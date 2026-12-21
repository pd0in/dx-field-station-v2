#!/usr/bin/env python3
"""DX Field Station – CAT-brug

Draait op een Raspberry Pi (of andere computer) die met een USB-kabel aan de set hangt.
De app (ook op iPhone en iPad) praat via een openbare MQTT-berichtenserver met deze brug.
Het kanaal is een vingerafdruk van de koppelcode; alleen wie de code kent, kan de set bedienen.

Veiligheid: de brug laat alleen frequentie- en mode-commando's door (FA, MD, en bij de
FT-897 opcodes 01, 03 en 07). Zenden, menu's wijzigen of iets anders kan via de brug niet.

Gebruik:  python3 dxfs-cat-brug.py            (zoekt zelf de USB-poort)
          python3 dxfs-cat-brug.py --poort /dev/ttyUSB0
          python3 dxfs-cat-brug.py --nieuwe-code
Benodigd: sudo apt install python3-serial python3-paho-mqtt
"""
import argparse, glob, hashlib, json, os, re, secrets, ssl, sys, threading, time
from urllib.parse import urlparse

try:
    import serial
    import paho.mqtt.client as mqtt
except ImportError:
    sys.exit("Ontbrekende onderdelen. Installeer ze met:\n  sudo apt install python3-serial python3-paho-mqtt")

BROKERS = ["wss://broker.emqx.io:8084/mqtt", "wss://broker.hivemq.com:8884/mqtt"]
CONF = os.path.expanduser("~/.dxfs-cat-brug.json")
ALFABET = "abcdefghjkmnpqrstuvwxyz23456789"  # geen 0/o, 1/l/i: makkelijk over te typen

def log(*a):
    print(time.strftime("%H:%M:%S"), *a, flush=True)

def topic_voor(code):
    schoon = re.sub(r"[^a-z0-9]", "", code.strip().lower())
    return "dxfs/cat1/" + hashlib.sha256(("dxfs-cat1:" + schoon).encode()).digest()[:12].hex()

def lees_conf():
    try:
        with open(CONF) as f:
            return json.load(f)
    except Exception:
        return {}

def nieuwe_code():
    c = "".join(secrets.choice(ALFABET) for _ in range(10))
    return c[:5] + "-" + c[5:]

def zoek_poort():
    # Yaesu FT-991A/FTDX101 geven twee poorten; de 'Enhanced' poort (if00 / port0) is voor CAT.
    kandidaten = sorted(glob.glob("/dev/serial/by-id/*"))
    for k in kandidaten:
        if "if00" in k or "port0" in k:
            return k
    if kandidaten:
        return kandidaten[0]
    for patroon in ("/dev/ttyUSB*", "/dev/ttyACM*", "/dev/cu.usbserial*", "/dev/cu.usbmodem*", "/dev/cu.SLAB*"):
        g = sorted(glob.glob(patroon))
        if g:
            return g[0]
    return None

TEKST_OK = re.compile(r"^(FA|FA\d{8,11}|MD|MD[0-9A-E]|MD0|MD0[0-9A-E])$")
Y5_OK = {0x01, 0x03, 0x07}

def filter_tx(proto, data):
    """Alleen veilige commando's doorlaten."""
    if proto == "y5":
        uit = bytearray()
        for i in range(0, len(data) - len(data) % 5, 5):
            blok = data[i:i + 5]
            if blok[4] in Y5_OK:
                uit += blok
            else:
                log("geweigerd (FT-897 opcode %02x)" % blok[4])
        return bytes(uit)
    uit = []
    for c in data.decode("ascii", "replace").split(";"):
        c = c.strip()
        if not c:
            continue
        if TEKST_OK.match(c):
            uit.append(c + ";")
        else:
            log("geweigerd:", c[:12])
    return "".join(uit).encode()

class Brug:
    def __init__(self, args, code):
        self.args, self.code = args, code
        self.topic = topic_voor(code)
        self.cfg = {"p": "kw", "baud": args.baud or 38400, "stop": 1}
        self.ser = None
        self.lock = threading.Lock()
        self.cl = None
        self.fout = ""

    # ---------- seriële poort ----------
    def open_set(self):
        with self.lock:
            if self.ser:
                try: self.ser.close()
                except Exception: pass
                self.ser = None
            poort = self.args.poort or zoek_poort()
            if not poort:
                self.fout = "Geen set gevonden. Zit de USB-kabel erin en staat de set aan?"
                log(self.fout); self.status(); return
            try:
                baud = self.args.baud or self.cfg["baud"]
                self.ser = serial.Serial(poort, baud, bytesize=8, parity="N",
                                         stopbits=2 if self.cfg.get("stop") == 2 else 1, timeout=0.05)
                try:
                    self.ser.dtr = True; self.ser.rts = False
                except Exception:
                    pass
                self.fout = ""
                log("set geopend:", poort, baud, "baud", "(" + self.cfg["p"] + ")")
            except Exception as e:
                self.fout = "Poort %s gaat niet open: %s" % (poort, e)
                log(self.fout)
        self.status()

    def lees_lus(self):
        while True:
            s = self.ser
            if not s:
                time.sleep(1)
                if not self.ser and self.cl:
                    self.open_set()
                continue
            try:
                d = s.read(256)
            except Exception as e:
                if s is not self.ser:  # poort werd net opnieuw geopend
                    continue
                log("set losgekoppeld:", e)
                with self.lock:
                    if self.ser is s: self.ser = None
                self.fout = "Set losgekoppeld"; self.status(); time.sleep(2)
                continue
            if d and self.cl:
                self.cl.publish(self.topic + "/rx", d, qos=0)

    # ---------- MQTT ----------
    def status(self, hello=False):
        if self.cl:
            m = {"on": True, "set": bool(self.ser)}
            if self.fout: m["err"] = self.fout
            if hello: m["hello"] = 1
            self.cl.publish(self.topic + "/st", json.dumps(m), qos=0, retain=True)

    def verbind(self, url):
        u = urlparse(url)
        ws = u.scheme in ("ws", "wss")
        kw = dict(client_id="dxfs-brug-" + secrets.token_hex(4), transport="websockets" if ws else "tcp")
        if hasattr(mqtt, "CallbackAPIVersion"):  # paho-mqtt 2.x
            cl = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, **kw)
        else:  # paho-mqtt 1.x (oudere Raspberry Pi OS)
            cl = mqtt.Client(**kw)
        if ws:
            cl.ws_set_options(path=u.path or "/mqtt")
        if u.scheme in ("wss", "mqtts"):
            cl.tls_set(cert_reqs=ssl.CERT_REQUIRED)
        cl.will_set(self.topic + "/st", json.dumps({"on": False}), qos=0, retain=True)
        cl.on_connect = self.on_connect
        cl.on_message = self.on_message
        cl.reconnect_delay_set(2, 30)
        cl.connect(u.hostname, u.port or (443 if u.scheme == "wss" else 1883), keepalive=30)
        return cl

    def on_connect(self, cl, ud, flags, rc, props=None):
        if getattr(rc, "is_failure", rc != 0):
            log("berichtenserver weigert:", rc); return
        cl.subscribe([(self.topic + "/tx", 0), (self.topic + "/cfg", 0)])
        log("online, wacht op de app")
        self.status(hello=True)

    def on_message(self, cl, ud, msg):
        if msg.topic.endswith("/cfg"):
            try:
                c = json.loads(msg.payload.decode())
            except Exception:
                return
            nieuw = {"p": c.get("p") if c.get("p") in ("kw", "yn", "y5") else "kw",
                     "baud": int(c.get("baud") or 38400), "stop": 2 if c.get("stop") == 2 else 1}
            if nieuw != self.cfg or not self.ser:
                self.cfg = nieuw; self.open_set()
            else:
                self.status()
            return
        try:
            data = bytes.fromhex(msg.payload.decode().strip())
        except Exception:
            return
        data = filter_tx(self.cfg["p"], data)
        if data and self.ser:
            try:
                with self.lock:
                    self.ser.write(data)
            except Exception as e:
                log("schrijven mislukt:", e)

    def start(self):
        threading.Thread(target=self.lees_lus, daemon=True).start()
        brokers = [self.args.broker] if self.args.broker else BROKERS
        i = 0
        while True:
            try:
                self.cl = self.verbind(brokers[i % len(brokers)])
                self.open_set()
                self.cl.loop_forever(retry_first_connection=True)
            except KeyboardInterrupt:
                break
            except Exception as e:
                log("geen verbinding met", brokers[i % len(brokers)], "-", e)
                i += 1; time.sleep(3)

def main():
    ap = argparse.ArgumentParser(description="DX Field Station CAT-brug")
    ap.add_argument("--poort", help="seriële poort, bijv. /dev/ttyUSB0 (anders automatisch)")
    ap.add_argument("--baud", type=int, help="vaste snelheid (anders zoals in de app ingesteld)")
    ap.add_argument("--nieuwe-code", action="store_true", help="maak een nieuwe koppelcode")
    ap.add_argument("--broker", help=argparse.SUPPRESS)
    ap.add_argument("--code", help=argparse.SUPPRESS)
    args = ap.parse_args()
    conf = lees_conf()
    code = args.code or conf.get("code")
    if not code or args.nieuwe_code:
        code = nieuwe_code()
        with open(CONF, "w") as f:
            json.dump({"code": code}, f)
        os.chmod(CONF, 0o600)
    print("\n  DX Field Station CAT-brug")
    print("  Koppelcode:  %s" % code.upper())
    print("  Vul deze code in de app in: Instellingen › Set bedienen (CAT).\n", flush=True)
    Brug(args, code).start()

if __name__ == "__main__":
    main()
