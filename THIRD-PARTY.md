# Licenties van onderdelen van derden

DX Field Station zelf: alle rechten voorbehouden, Richard Middel (PD0IN) en Raimond (zie LICENSE).
Dit bestand noemt de onderdelen van anderen die in de gebouwde webapp zitten, met hun licentie.
Het wordt bij elke bouwstap meegekopieerd naar de webapp (`THIRD-PARTY.md`).

## In de webapp gebundeld

| Onderdeel | Licentie | Waarvoor |
|---|---|---|
| Leaflet | BSD-2-Clause | kaart |
| @ham2k/lib-callsigns | MIT | roepnamen herkennen |
| @ham2k/lib-country-files | MIT | landenlijst (cty.dat) |
| MQTT.js | MIT | spots via MQTT |
| PeerJS | MIT | online oefenen |
| pbf | BSD-3-Clause | kaarttegels lezen |
| @mapbox/vector-tile | BSD-3-Clause | kaarttegels lezen |
| vosk-browser en de kleine Vosk-spraakmodellen (nl, en-us) | Apache-2.0 | spraakherkenning bij Letters leren |
| DSEG7 (lettertype, keshikan) | SIL Open Font License 1.1 | cijfers van het radiodisplay |
| Spraakbestanden Luistertraining: Kokoro TTS (Apache-2.0, Engels) en Piper-stemmen nl_NL-pim en nl_NL-ronnie (CC0, Nederlands) | Apache-2.0 / CC0 | gesproken woorden |

De licentietekst van elk onderdeel staat hieronder.

### Leaflet (BSD-2-Clause)

```
BSD 2-Clause License

Copyright (c) 2010-2023, Volodymyr Agafonkin
Copyright (c) 2010-2011, CloudMade
All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this
   list of conditions and the following disclaimer.

2. Redistributions in binary form must reproduce the above copyright notice,
   this list of conditions and the following disclaimer in the documentation
   and/or other materials provided with the distribution.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
```

### @ham2k/lib-callsigns (MIT)

```
Copyright ©2023 Sebastian Delmont sd@notso.net

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice (including the next paragraph) shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
```

### @ham2k/lib-country-files (MIT)

```
Copyright ©2023 Sebastian Delmont sd@notso.net

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice (including the next paragraph) shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
```

### MQTT.js (MIT)

```
The MIT License (MIT)
=====================

Copyright (c) 2015-2016 MQTT.js contributors
---------------------------------------

*MQTT.js contributors listed at <https://github.com/mqttjs/MQTT.js#contributors>*

Copyright 2011-2014 by Adam Rudd

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
```

### PeerJS (MIT)

```
Copyright (c) 2015 Michelle Bu and Eric Zhang, http://peerjs.com

(The MIT License)

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
"Software"), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
```

### pbf (BSD-3-Clause)

```
Copyright (c) 2024, Mapbox
All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

* Redistributions of source code must retain the above copyright notice, this
  list of conditions and the following disclaimer.

* Redistributions in binary form must reproduce the above copyright notice,
  this list of conditions and the following disclaimer in the documentation
  and/or other materials provided with the distribution.

* Neither the name of pbf nor the names of its
  contributors may be used to endorse or promote products derived from
  this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
```

### @mapbox/vector-tile (BSD-3-Clause)

```
Copyright (c) 2024, Mapbox

All rights reserved.

Redistribution and use in source and binary forms, with or without modification,
are permitted provided that the following conditions are met:

    * Redistributions of source code must retain the above copyright notice,
      this list of conditions and the following disclaimer.
    * Redistributions in binary form must reproduce the above copyright notice,
      this list of conditions and the following disclaimer in the documentation
      and/or other materials provided with the distribution.
    * Neither the name of Mapbox nor the names of its contributors
      may be used to endorse or promote products derived from this software
      without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS
"AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT
LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR
A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR
CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL,
EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO,
PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR
PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF
LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING
NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS
SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
```

### vosk-browser en Vosk-modellen (Apache-2.0)

Copyright Alpha Cephei Inc. en de makers van vosk-browser. Licentie: Apache License 2.0, volledige tekst op https://www.apache.org/licenses/LICENSE-2.0. De modellen komen van https://alphacephei.com/vosk/models.

### DSEG7 (SIL Open Font License 1.1)

Copyright (c) 2017, keshikan (http://www.keshikan.net), met de gereserveerde naam "DSEG". Licentie: SIL Open Font License 1.1, https://openfontlicense.org. De licentietekst staat ook in vendor/dx-opmaak/src/fonts/DSEG-LICENSE.txt.

## Bibliotheken die door bovenstaande worden meegebracht

Door esbuild in de bundel gezet voor zover de browser ze nodig heeft. Alle licenties zijn MIT, ISC, BSD of 0BSD (toegestaan met naamsvermelding); de tekst van elk staat in het pakket zelf (node_modules/<naam>/LICENSE).

| Pakket | Versie | Licentie |
|---|---|---|
| @babel/runtime | 7.29.20 | MIT |
| @ham2k/lib-cqmag-data | 1.2.1 | MIT |
| @mapbox/point-geometry | 1.1.0 | ISC |
| @msgpack/msgpack | 2.8.0 | ISC |
| @types/geojson | 7946.0.16 | MIT |
| @types/node | 26.6.12 | MIT |
| @types/readable-stream | 4.0.25 | MIT |
| @types/ws | 8.18.2 | MIT |
| abort-controller | 3.0.0 | MIT |
| base64-js | 1.5.1 | MIT |
| bl | 6.1.6 | MIT |
| broker-factory | 3.1.16 | MIT |
| buffer | 6.0.3 | MIT |
| buffer-from | 1.1.2 | MIT |
| commist | 3.2.0 | MIT |
| concat-stream | 2.0.0 | MIT |
| debug | 2.6.9 | MIT |
| event-target-shim | 5.0.1 | MIT |
| eventemitter3 | 4.0.7 | MIT |
| events | 3.3.0 | MIT |
| fast-unique-numbers | 9.0.27 | MIT |
| help-me | 5.0.0 | MIT |
| ieee754 | 1.2.1 | BSD-3-Clause |
| inherits | 2.0.4 | ISC |
| ip-address | 10.7.7 | MIT |
| lru-cache | 10.4.3 | ISC |
| minimist | 1.2.8 | MIT |
| mqtt-packet | 9.0.2 | MIT |
| ms | 2.0.0 | MIT |
| peerjs-js-binarypack | 2.1.0 | MIT |
| process | 0.11.10 | MIT |
| process-nextick-args | 2.0.1 | MIT |
| protocol-buffers-schema | 3.6.1 | MIT |
| readable-stream | 4.8.0 | MIT |
| resolve-protobuf-schema | 2.1.0 | MIT |
| rfdc | 1.4.1 | MIT |
| safe-buffer | 5.2.1 | MIT |
| sdp | 3.2.3 | MIT |
| smart-buffer | 4.2.0 | MIT |
| socks | 2.8.11 | MIT |
| split2 | 4.2.0 | ISC |
| string_decoder | 1.4.0 | MIT |
| tslib | 2.9.1 | 0BSD |
| typedarray | 0.0.6 | MIT |
| undici-types | 8.9.0 | MIT |
| uuid | 9.0.0 | MIT |
| webrtc-adapter | 9.0.6 | BSD-3-Clause |
| worker-factory | 7.0.51 | MIT |
| worker-timers | 8.0.36 | MIT |
| worker-timers-broker | 8.0.19 | MIT |
| worker-timers-worker | 9.0.16 | MIT |
| ws | 8.23.3 | MIT |

## Alleen bij het bouwen gebruikt (niet in de webapp)

esbuild (MIT), fflate (MIT), tar (BlueOak-1.0.0), peer (MIT).

## Gegevens

- Referentielijsten (parken, toppen, kastelen) worden bij het bouwen opgehaald uit openbare lijsten van POTA, WWFF, SOTA/GMA en Ham2K; de rechten blijven bij de beheerders. De coördinaten van de Nederlandse WCA-kastelen komen uit OpenStreetMap (ODbL, © OpenStreetMap-bijdragers).
- Kaarten: © OpenStreetMap-bijdragers, OpenTopoMap (CC-BY-SA, SRTM) en Esri World Imagery; de bronvermelding staat op de kaart.
- De CW-decoder is eigen werk van Richard Middel (zie vendor/cw-decoder/README.md).
