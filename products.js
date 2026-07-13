(function(){
  // ---- Product data, scraped from kirloskaroilengines.com (Kirloskar Powergen) product pages ----
  var gensets = [
    // DIESEL — every distinct kVA capacity Kirloskar Powergen lists (3.5–3000 kVA).
    // Where a capacity has multiple engine/core configurations, the primary/standard
    // configuration is listed here; a few additional Optiprime multi-core variants at
    // the same capacity (e.g. quad/hexa-core options) are not separately catalogued.
    { fuel:"diesel", name:"3.5 kVA Diesel Generator (Sentinel Inverter)", model:"KG4-P-3.5AS", kva:3.5, kw:2.8, voltage:"230V", phase:"Single Phase", frequency:"50Hz", engine:"CC 418 G1", noise:"<75 dB(A)", emission:"CPCB IV+", weight:"170 kg", dimensions:"950 × 595 × 855 mm", image:"https://www.kirloskaroilengines.com/documents/6887317/6992907/805+x+675+px-Sentinel_3.5.png/2d043e76-ffe3-47b8-754a-79f284b5bf55?version=1.0", sourceUrl:"https://www.kirloskaroilengines.com/web/oil-engines-ltd/products/power-gen/sentinel/3.5-kva-diesel-inverter" },
    { fuel:"diesel", name:"5.5 kVA Diesel Generator (Sentinel Inverter)", model:"KG4-P-5.5AS", kva:5.5, kw:4.4, voltage:"230V", phase:"Single Phase", frequency:"50Hz", engine:"CC 418 G1", noise:"<75 dB(A)", emission:"CPCB IV+", weight:"170 kg", dimensions:"950 × 595 × 855 mm", image:"https://www.kirloskaroilengines.com/documents/6887317/6992909/805+x+675+px-Sentinel_5.5.png/13e087f3-9521-ca02-82e1-4c28851fcb97?version=1.0", sourceUrl:"https://www.kirloskaroilengines.com/web/oil-engines-ltd/products/power-gen/sentinel/5.5-kva-diesel-inverter" },
    { fuel:"diesel", name:"7.5 kVA Diesel Generator", model:"KG4-7.5WS1", kva:7.5, kw:6, voltage:"230V (1Ø) / 415V (3Ø)", phase:"Single/Three Phase", frequency:"50Hz", engine:"2R550NA 4G1", noise:"<75 dB(A)", emission:"CPCB IV+", weight:"545–550 kg", dimensions:"1600 × 760 × 1050 mm", image:"https://www.kirloskaroilengines.com/documents/6887317/6992861/805+x+675+px-Domestic_7.5-20.png/9c57b1fa-058a-2661-bc5b-4283733ee819?version=1.0", sourceUrl:"https://www.kirloskaroilengines.com/web/oil-engines-ltd/products/power-gen/genset/lhp/diesel-generators/7.5-kva-diesel-genset" },
    { fuel:"diesel", name:"7.5 kVA Diesel Generator (Sentinel Inverter)", model:"KG4-P-7.5AS", kva:7.5, kw:6, voltage:"230V", phase:"Single Phase", frequency:"50Hz", engine:"CC 519", noise:"<75 dB(A)", emission:"CPCB IV+", weight:"220 kg", dimensions:"1135 × 730 × 860 mm", image:"https://www.kirloskaroilengines.com/documents/6887317/6992911/805+x+675+px-Sentinel_7.5.png/a5f62f65-0f00-e179-7c70-936048eb5f2a?version=1.0", sourceUrl:"https://www.kirloskaroilengines.com/web/oil-engines-ltd/products/power-gen/sentinel/7.5-kva-diesel-genset" },
    { fuel:"diesel", name:"10 kVA Diesel Generator", model:"KG4-10WS1", kva:10, kw:8, voltage:"230V (1Ø) / 415V (3Ø)", phase:"Single/Three Phase", frequency:"50Hz", engine:"3R550NA 4G1", noise:"<75 dB(A)", emission:"CPCB IV+", weight:"585–590 kg", dimensions:"1800 × 760 × 1050 mm", image:"https://www.kirloskaroilengines.com/documents/6887317/6992861/805+x+675+px-Domestic_7.5-20.png/9c57b1fa-058a-2661-bc5b-4283733ee819?version=1.0", sourceUrl:"https://www.kirloskaroilengines.com/web/oil-engines-ltd/products/power-gen/genset/lhp/diesel-generators/10-kva-diesel-genset" },
    { fuel:"diesel", name:"15 kVA Diesel Generator", model:"KG4-15WS1", kva:15, kw:12, voltage:"230V (1Ø) / 415V (3Ø)", phase:"Single/Three Phase", frequency:"50Hz", engine:"3R550TC 4G1", noise:"<75 dB(A)", emission:"CPCB IV+", weight:"605–610 kg", dimensions:"1850 × 760 × 1050 mm", image:"https://www.kirloskaroilengines.com/documents/6887317/6992861/805+x+675+px-Domestic_7.5-20.png/9c57b1fa-058a-2661-bc5b-4283733ee819?version=1.0", sourceUrl:"https://www.kirloskaroilengines.com/web/oil-engines-ltd/products/power-gen/genset/lhp/diesel-generators/15-kva-diesel-genset" },
    { fuel:"diesel", name:"20 kVA Diesel Generator", model:"KG4-20WS1", kva:20, kw:16, voltage:"230V (1Ø) / 415V (3Ø)", phase:"Single/Three Phase", frequency:"50Hz", engine:"3R550TA 4G1", noise:"<75 dB(A)", emission:"CPCB IV+", weight:"680–690 kg", dimensions:"2180 × 905 × 1150 mm", image:"https://www.kirloskaroilengines.com/documents/6887317/6992861/805+x+675+px-Domestic_7.5-20.png/9c57b1fa-058a-2661-bc5b-4283733ee819?version=1.0", sourceUrl:"https://www.kirloskaroilengines.com/web/oil-engines-ltd/products/power-gen/genset/lhp/diesel-generators/20-kva-diesel-genset" },
    { fuel:"diesel", name:"25 kVA Diesel Generator", model:"KG4-25WS1", kva:25, kw:20, voltage:"230V (1Ø) / 415V (3Ø)", phase:"Single/Three Phase", frequency:"50Hz", engine:"3R550ETA 4G1", noise:"<75 dB(A)", emission:"CPCB IV+", weight:"770–780 kg", dimensions:"2330 × 950 × 1260 mm", image:"https://www.kirloskaroilengines.com/documents/6887317/6992859/805+x+675+px-Domestic_25-58.5.png/ca2b44c4-e2e0-347a-d795-8ce289000d13?version=1.0", sourceUrl:"https://www.kirloskaroilengines.com/web/oil-engines-ltd/products/power-gen/genset/lhp/diesel-generators/25-kva-diesel-genset" },
    { fuel:"diesel", name:"30 kVA Diesel Generator", model:"KG4-30WS1", kva:30, kw:24, voltage:"230V (1Ø) / 415V (3Ø)", phase:"Single/Three Phase", frequency:"50Hz", engine:"3R1190ENA 4G1", noise:"<75 dB(A)", emission:"CPCB IV+", weight:"1025–1040 kg", dimensions:"2500 × 950 × 1385 mm", image:"https://www.kirloskaroilengines.com/documents/6887317/6992859/805+x+675+px-Domestic_25-58.5.png/ca2b44c4-e2e0-347a-d795-8ce289000d13?version=1.0", sourceUrl:"https://www.kirloskaroilengines.com/web/oil-engines-ltd/products/power-gen/genset/lhp/diesel-generators/30-kva-diesel-genset" },
    { fuel:"diesel", name:"40 kVA Diesel Generator", model:"KG4-40WS1", kva:40, kw:32, voltage:"415V (3Ø)", phase:"Three Phase", frequency:"50Hz", engine:"3R1190ETA 4G1", noise:"<75 dB(A)", emission:"CPCB IV+", weight:"1165–1180 kg", dimensions:"2750 × 1050 × 1495 mm", image:"https://www.kirloskaroilengines.com/documents/6887317/6992859/805+x+675+px-Domestic_25-58.5.png/ca2b44c4-e2e0-347a-d795-8ce289000d13?version=1.0", sourceUrl:"https://www.kirloskaroilengines.com/web/oil-engines-ltd/products/power-gen/genset/lhp/diesel-generators/40-kva-diesel-genset" },
    { fuel:"diesel", name:"58.5 kVA Diesel Generator", model:"KG4-58.5WS", kva:58.5, kw:46.8, voltage:"415V (3Ø)", phase:"Three Phase", frequency:"50Hz", engine:"4R810ETA 4G1", noise:"<75 dB(A)", emission:"CPCB IV+", weight:"1460–1485 kg", dimensions:"2900 × 1100 × 1580 mm", image:"https://www.kirloskaroilengines.com/documents/6887317/6992859/805+x+675+px-Domestic_25-58.5.png/ca2b44c4-e2e0-347a-d795-8ce289000d13?version=1.0", sourceUrl:"https://www.kirloskaroilengines.com/web/oil-engines-ltd/products/power-gen/genset/lhp/diesel-generators/58.5-kva-diesel-genset" },
    { fuel:"diesel", name:"82.5 kVA Diesel Generator", model:"KG4-82.5WS1", kva:82.5, kw:66, voltage:"415V (3Ø)", phase:"Three Phase", frequency:"50Hz", engine:"4R1190ETA 4G1", noise:"<75 dB(A)", emission:"CPCB IV+", weight:"1800–1860 kg", dimensions:"3200 × 1350 × 1595 mm", image:"https://www.kirloskaroilengines.com/documents/6887317/6992863/805+x+675+px-Domestic_82.5-160.png/731ec7b3-699d-5d05-96a4-632537a7fe60?version=1.0", sourceUrl:"https://www.kirloskaroilengines.com/web/oil-engines-ltd/lhp-82.5-kva-diesel-genset" },
    { fuel:"diesel", name:"117 kVA Optiprime Diesel Generator (Dual Core)", model:"Optiprime 117", kva:117, kw:93.6, voltage:"415V (3Ø)", phase:"Three Phase", frequency:"50Hz", engine:"4R810ETA 4G1", noise:"<75 dB(A)", emission:"CPCB IV+", weight:"2511 kg", dimensions:"2900 × 2100 × 1701 mm", image:"https://www.kirloskaroilengines.com/documents/6887317/6987310/805+x+675+px-Optiprime_2500.png/f6a2da6b-417c-d108-e92b-fbabac773c2b?version=2.0", sourceUrl:"https://www.kirloskaroilengines.com/web/oil-engines-ltd/products/power-gen/genset/optiprime/diesel-generators/117-kva-diesel-genset" },
    { fuel:"diesel", name:"125 kVA Diesel Generator", model:"KG4-125WS1", kva:125, kw:100, voltage:"415V (3Ø)", phase:"Three Phase", frequency:"50Hz", engine:"4K1080ETA 4G1", noise:"<75 dB(A)", emission:"CPCB IV+", weight:"2200–2260 kg", dimensions:"3200 × 1350 × 1800 mm", image:"https://www.kirloskaroilengines.com/documents/6887317/6992863/805+x+675+px-Domestic_82.5-160.png/731ec7b3-699d-5d05-96a4-632537a7fe60?version=1.0", sourceUrl:"https://www.kirloskaroilengines.com/web/oil-engines-ltd/lhp-125-kva-diesel-genset" },
    { fuel:"diesel", name:"160 kVA Diesel Generator", model:"KG4-160WS11", kva:160, kw:128, voltage:"415V (3Ø)", phase:"Three Phase", frequency:"50Hz", engine:"6K1080ETA 4G1", noise:"<75 dB(A)", emission:"CPCB IV+", weight:"2980–3050 kg", dimensions:"4200 × 1450 × 1900 mm", image:"https://www.kirloskaroilengines.com/documents/6887317/6992863/805+x+675+px-Domestic_82.5-160.png/731ec7b3-699d-5d05-96a4-632537a7fe60?version=1.0", sourceUrl:"https://www.kirloskaroilengines.com/web/oil-engines-ltd/products/power-gen/genset/lhp/diesel-generators/160-kva-diesel-genset" },
    { fuel:"diesel", name:"200 kVA Diesel Generator", model:"KG4-200WS1", kva:200, kw:160, voltage:"415V (3Ø)", phase:"Three Phase", frequency:"50Hz", engine:"6K1080ETA 4G2", noise:"<75 dB(A)", emission:"CPCB IV+", weight:"3080–3150 kg", dimensions:"4200 × 1450 × 1900 mm", image:"https://www.kirloskaroilengines.com/documents/6887317/6992857/805+x+675+px-Domestic_200-250.png/b129c033-7aa0-04ac-cb35-367fc7702ee8?version=1.0", sourceUrl:"https://www.kirloskaroilengines.com/web/oil-engines-ltd/products/power-gen/genset/lhp/diesel-generators/200-kva-diesel-genset" },
    { fuel:"diesel", name:"250 kVA Diesel Generator", model:"KG4-250WS1", kva:250, kw:200, voltage:"415V (3Ø)", phase:"Three Phase", frequency:"50Hz", engine:"6SL90ETA 4G2", noise:"<75 dB(A)", emission:"CPCB IV+", weight:"3990–4100 kg", dimensions:"4750 × 1700 × 2005 mm", image:"https://www.kirloskaroilengines.com/documents/6887317/6992857/805+x+675+px-Domestic_200-250.png/b129c033-7aa0-04ac-cb35-367fc7702ee8?version=1.0", sourceUrl:"https://www.kirloskaroilengines.com/products/power-gen/genset/lhp/diesel-generators/250-kva-diesel-genset" },
    { fuel:"diesel", name:"320 kVA Diesel Generator", model:"KG4-320WS1", kva:320, kw:256, voltage:"415V (3Ø)", phase:"Three Phase", frequency:"50Hz", engine:"6SL90ETA 4G3", noise:"<75 dB(A)", emission:"CPCB IV+", weight:"4090–4200 kg", dimensions:"4750 × 1700 × 2005 mm", image:"https://www.kirloskaroilengines.com/documents/6887317/6992869/805+x+675+px-Domestic_320-750.png/b063b1e3-b82d-4a3d-5654-0f9942482bd2?version=1.0", sourceUrl:"https://www.kirloskaroilengines.com/web/oil-engines-ltd/products/power-gen/genset/mhp/diesel-generators/320-kva-diesel-genset" },
    { fuel:"diesel", name:"400 kVA Optiprime Diesel Generator (Dual Core)", model:"Optiprime 400", kva:400, kw:320, voltage:"415V (3Ø)", phase:"Three Phase", frequency:"50Hz", engine:"6K1080ETA 4G2", noise:"<75 dB(A)", emission:"CPCB IV+", weight:"6000 kg", dimensions:"7500 × 1450 × 1900 mm", image:"https://www.kirloskaroilengines.com/documents/6887317/6987310/805+x+675+px-Optiprime_2500.png/f6a2da6b-417c-d108-e92b-fbabac773c2b?version=2.0", sourceUrl:"https://www.kirloskaroilengines.com/web/oil-engines-ltd/products/power-gen/genset/optiprime/diesel-generators/400kva-diesel-gensets" },
    { fuel:"diesel", name:"500 kVA Diesel Generator", model:"KG4-500WS", kva:500, kw:400, voltage:"415V (3Ø)", phase:"Three Phase", frequency:"50Hz", engine:"DV8ETA 4G3", noise:"<75 dB(A)", emission:"CPCB IV+", weight:"6240–6435 kg", dimensions:"5575 × 2125 × 2610 mm", image:"https://www.kirloskaroilengines.com/documents/6887317/6992869/805+x+675+px-Domestic_320-750.png/b063b1e3-b82d-4a3d-5654-0f9942482bd2?version=1.0", sourceUrl:"https://www.kirloskaroilengines.com/web/oil-engines-ltd/products/power-gen/genset/mhp/diesel-generators/500-kva-diesel-genset" },
    { fuel:"diesel", name:"625 kVA Diesel Generator", model:"KG4-625WS11", kva:625, kw:500, voltage:"415V (3Ø)", phase:"Three Phase", frequency:"50Hz", engine:"DV10ETA 4G2", noise:"<75 dB(A)", emission:"CPCB IV+", weight:"8150–8370 kg", dimensions:"6500 × 2125 × 2710 mm", image:"https://www.kirloskaroilengines.com/documents/6887317/6992869/805+x+675+px-Domestic_320-750.png/b063b1e3-b82d-4a3d-5654-0f9942482bd2?version=1.0", sourceUrl:"https://www.kirloskaroilengines.com/web/oil-engines-ltd/products/power-gen/genset/mhp/diesel-generators/625-kva-diesel-genset" },
    { fuel:"diesel", name:"640 kVA Optiprime Diesel Generator (Dual Core)", model:"Optiprime 640", kva:640, kw:512, voltage:"415V (3Ø)", phase:"Three Phase", frequency:"50Hz", engine:"Dual Core SL90", noise:"<75 dB(A)", emission:"CPCB IV+", weight:"8500 kg", dimensions:"8500 × 1700 × 2042 mm", image:"https://www.kirloskaroilengines.com/documents/6887317/6987310/805+x+675+px-Optiprime_2500.png/f6a2da6b-417c-d108-e92b-fbabac773c2b?version=2.0", sourceUrl:"https://www.kirloskaroilengines.com/web/oil-engines-ltd/products/power-gen/genset/optiprime/diesel-generators/640-kva-diesel-genset" },
    { fuel:"diesel", name:"700 kVA Optiprime Diesel Generator (Dual Core)", model:"Optiprime 700", kva:700, kw:560, voltage:"415V (3Ø)", phase:"Three Phase", frequency:"50Hz", engine:"Dual Core SL90", noise:"<75 dB(A)", emission:"CPCB IV+", weight:"8500 kg", dimensions:"8500 × 1700 × 2042 mm", image:"https://www.kirloskaroilengines.com/documents/6887317/6987310/805+x+675+px-Optiprime_2500.png/f6a2da6b-417c-d108-e92b-fbabac773c2b?version=2.0", sourceUrl:"https://www.kirloskaroilengines.com/web/oil-engines-ltd/products/power-gen/genset/optiprime/diesel-generators/700-kva-diesel-genset" },
    { fuel:"diesel", name:"750 kVA Diesel Generator", model:"KG4-750WS", kva:750, kw:600, voltage:"415V (3Ø)", phase:"Three Phase", frequency:"50Hz", engine:"DV12ETA 4G2", noise:"<75 dB(A)", emission:"CPCB IV+", weight:"8760–9100 kg", dimensions:"6800 × 2300 × 2715 mm", image:"https://www.kirloskaroilengines.com/documents/6887317/6992869/805+x+675+px-Domestic_320-750.png/b063b1e3-b82d-4a3d-5654-0f9942482bd2?version=1.0", sourceUrl:"https://www.kirloskaroilengines.com/web/oil-engines-ltd/products/power-gen/genset/mhp/diesel-generators/750-kva-diesel-genset" },
    { fuel:"diesel", name:"1000 kVA Optiprime Diesel Generator (Dual Core)", model:"Optiprime 1000", kva:1000, kw:800, voltage:"415V (3Ø)", phase:"Three Phase", frequency:"50Hz", engine:"DV8ETA 4G3", noise:"<75 dB(A)", emission:"CPCB IV+", weight:"—", dimensions:"—", image:"https://www.kirloskaroilengines.com/documents/6887317/6987310/805+x+675+px-Optiprime_2500.png/f6a2da6b-417c-d108-e92b-fbabac773c2b?version=2.0", sourceUrl:"https://www.kirloskaroilengines.com/products/power-gen/genset/optiprime/diesel-generators/optiprime-1000-kva-diesel-genset" },
    { fuel:"diesel", name:"1010 kVA Diesel Generator", model:"KG1-1010WS", kva:1010, kw:808, voltage:"415V (3Ø)", phase:"Three Phase", frequency:"50Hz", engine:"DV16ETA", noise:"Low-NVH design", emission:"CPCB IV+", weight:"13200 kg", dimensions:"7800 × 2300 × 2713 mm", image:"https://www.kirloskaroilengines.com/documents/6887317/6992851/805+x+675+px-Domestic_1010-1500.png/9baa1e5f-fc1f-eafb-12a7-013c0ae4b2e2?version=1.0", sourceUrl:"https://www.kirloskaroilengines.com/web/oil-engines-ltd/products/power-gen/genset/hhp/diesel-generators/1010-kva-diesel-genset" },
    { fuel:"diesel", name:"1250 kVA Optiprime Diesel Generator (Dual Core)", model:"Optiprime 1250", kva:1250, kw:1000, voltage:"415V (3Ø)", phase:"Three Phase", frequency:"50Hz", engine:"DV10ETA 4G2", noise:"<75 dB(A)", emission:"CPCB IV+", weight:"—", dimensions:"—", image:"https://www.kirloskaroilengines.com/documents/6887317/6987310/805+x+675+px-Optiprime_2500.png/f6a2da6b-417c-d108-e92b-fbabac773c2b?version=2.0", sourceUrl:"https://www.kirloskaroilengines.com/products/power-gen/genset/optiprime/diesel-generators/optiprime-1250-kva-diesel-genset" },
    { fuel:"diesel", name:"1500 kVA Diesel Generator", model:"KG1-1500WS", kva:1500, kw:1200, voltage:"415V (3Ø)", phase:"Three Phase", frequency:"50Hz", engine:"12K4300-E2", noise:"Low-NVH design", emission:"CPCB IV+", weight:"18750 kg", dimensions:"8500 × 2560 × 3120 mm", image:"https://www.kirloskaroilengines.com/documents/6887317/6992851/805+x+675+px-Domestic_1010-1500.png/9baa1e5f-fc1f-eafb-12a7-013c0ae4b2e2?version=1.0", sourceUrl:"https://www.kirloskaroilengines.com/web/oil-engines-ltd/products/power-gen/genset/hhp/diesel-generators/1500-kva-diesel-genset" },
    { fuel:"diesel", name:"2020 kVA Optiprime Diesel Generator (Dual Core)", model:"Optiprime 2020", kva:2020, kw:1616, voltage:"415V (3Ø)", phase:"Three Phase", frequency:"50Hz", engine:"DV16ETA G3", noise:"25 dBA insertion loss", emission:"CPCB IV+", weight:"—", dimensions:"—", image:"https://www.kirloskaroilengines.com/documents/6887317/6987310/805+x+675+px-Optiprime_2500.png/f6a2da6b-417c-d108-e92b-fbabac773c2b?version=2.0", sourceUrl:"https://www.kirloskaroilengines.com/products/power-gen/genset/optiprime/diesel-generators/optiprime-2020-kva-diesel-genset" },
    { fuel:"diesel", name:"2500 kVA Optiprime Diesel Generator (Dual/Quad Core)", model:"Optiprime 2500", kva:2500, kw:2000, voltage:"415V (3Ø)", phase:"Three Phase", frequency:"50Hz", engine:"DV16ETA G4", noise:"25 dBA insertion loss", emission:"CPCB IV+", weight:"—", dimensions:"—", image:"https://www.kirloskaroilengines.com/documents/6887317/6987310/805+x+675+px-Optiprime_2500.png/f6a2da6b-417c-d108-e92b-fbabac773c2b?version=2.0", sourceUrl:"https://www.kirloskaroilengines.com/products/power-gen/genset/optiprime/diesel-generators/optiprime-2500-kva-diesel-genset" },
    { fuel:"diesel", name:"3000 kVA Optiprime Diesel Generator (Dual/Hexa Core)", model:"OP-3000WS", kva:3000, kw:2400, voltage:"415V (3Ø)", phase:"Three Phase", frequency:"50Hz", engine:"12K4300-E2", noise:"25 dBA insertion loss", emission:"CPCB IV+", weight:"—", dimensions:"—", image:"https://www.kirloskaroilengines.com/documents/6887317/6987310/805+x+675+px-Optiprime_2500.png/f6a2da6b-417c-d108-e92b-fbabac773c2b?version=2.0", sourceUrl:"https://www.kirloskaroilengines.com/products/power-gen/genset/optiprime/diesel-generators/optiprime-3000-kva-diesel-genset" },

    // PETROL — full Kirloskar Powergen petrol range
    { fuel:"petrol", name:"2.8 kW Petrol Generator (Sentinel Inverter)", model:"KG4-PP-3AS", kva:3.5, kw:2.8, voltage:"230V", phase:"Single Phase", frequency:"50Hz", engine:"CCP 196", noise:"<86 LWA", emission:"CPCB IV+", weight:"83 kg", dimensions:"820 × 480 × 630 mm", image:"https://www.kirloskaroilengines.com/documents/d/oil-engines-ltd/530-x-370-px-sentinel_2-8", sourceUrl:"https://www.kirloskaroilengines.com/web/oil-engines-ltd/products/power-gen/sentinel/2.8-kw-petrol-inverter" },
    { fuel:"petrol", name:"5 kW Petrol Generator (Sentinel Inverter)", model:"KG4-PP-5AS", kva:6.3, kw:5, voltage:"230V", phase:"Single Phase", frequency:"50Hz", engine:"CCP 389", noise:"<86 LWA", emission:"CPCB IV+", weight:"150 kg", dimensions:"1040 × 550 × 685 mm", image:"https://www.kirloskaroilengines.com/documents/6887317/6992905/805+x+675+px-Sentinel_2.8.png/d0f1c463-4713-be03-4aab-c8c420bf6e9c?version=1.0", sourceUrl:"https://www.kirloskaroilengines.com/web/oil-engines-ltd/products/power-gen/sentinel/5-kw-petrol-genset" },

    // GAS (PNG/Natural Gas) — all 6 models Kirloskar Powergen offers
    { fuel:"gas", name:"15 kVA Natural Gas Generator", model:"KG4-15AS NG1", kva:15, kw:12, voltage:"230V", phase:"Single Phase", frequency:"50Hz", engine:"HA294 NG1", noise:"<75 dB(A)", emission:"CPCB IV+", weight:"850 kg", dimensions:"1740 × 1050 × 1410 mm", alternator:"86% efficiency, Class H insulation", image:"https://www.kirloskaroilengines.com/documents/6887317/6992881/805+x+675+px-Png_15.png/6576b8f7-0fe3-c5dc-916c-b48e95d16273?version=1.0", sourceUrl:"https://www.kirloskaroilengines.com/web/oil-engines-ltd/products/power-gen/genset/png/gas-generators/15-kva-natural-gas-genset" },
    { fuel:"gas", name:"30 kVA Natural Gas Generator", model:"KG4-30WS NG1", kva:30, kw:24, voltage:"230V", phase:"Three Phase", frequency:"50Hz", engine:"3R1040 NG1", noise:"<75 dB(A)", emission:"CPCB IV+", weight:"1100 kg", dimensions:"2550 × 1122 × 1410 mm", alternator:"82.2% efficiency, Class H insulation", image:"https://www.kirloskaroilengines.com/documents/6887317/6992883/805+x+675+px-Png_250.png/4f9fe1ad-8a52-418a-9341-11cb09bc1fc2?version=1.0", sourceUrl:"https://www.kirloskaroilengines.com/web/oil-engines-ltd/products/power-gen/genset/png/gas-generators/30-kva-natural-gas-genset" },
    { fuel:"gas", name:"58.5 kVA Natural Gas Generator", model:"KG4-58.5WS NG1", kva:58.5, kw:46.8, voltage:"230V", phase:"Three Phase", frequency:"50Hz", engine:"6R1080 NG1", noise:"<75 dB(A)", emission:"CPCB IV+", weight:"2500 kg", dimensions:"3325 × 1225 × 1800 mm", alternator:"91% efficiency, Class H insulation", image:"https://www.kirloskaroilengines.com/documents/6887317/6992883/805+x+675+px-Png_250.png/4f9fe1ad-8a52-418a-9341-11cb09bc1fc2?version=1.0", sourceUrl:"https://www.kirloskaroilengines.com/web/oil-engines-ltd/products/power-gen/genset/png/gas-generators/58.5-kva-natural-gas-genset" },
    { fuel:"gas", name:"125 kVA Natural Gas Generator", model:"KG4-125WS NG1", kva:125, kw:100, voltage:"230V", phase:"Three Phase", frequency:"50Hz", engine:"SL90TA NG1", noise:"<75 dB(A)", emission:"CPCB IV+", weight:"3600 kg", dimensions:"3750 × 1500 × 1980 mm", alternator:"92.5% efficiency, Class H insulation", image:"https://www.kirloskaroilengines.com/documents/6887317/6992883/805+x+675+px-Png_250.png/4f9fe1ad-8a52-418a-9341-11cb09bc1fc2?version=1.0", sourceUrl:"https://www.kirloskaroilengines.com/web/oil-engines-ltd/products/power-gen/genset/png/gas-generators/125-kva-natural-gas-genset" },
    { fuel:"gas", name:"250 kVA Natural Gas Generator", model:"KG4-250WS NG1", kva:250, kw:200, voltage:"230V", phase:"Three Phase", frequency:"50Hz", engine:"DV8TA NG1", noise:"<75 dB(A)", emission:"CPCB IV+", weight:"5700 kg", dimensions:"5100 × 2000 × 2410 mm", alternator:"92.5% efficiency, Class H insulation", image:"https://www.kirloskaroilengines.com/documents/6887317/6992883/805+x+675+px-Png_250.png/4f9fe1ad-8a52-418a-9341-11cb09bc1fc2?version=1.0", sourceUrl:"https://www.kirloskaroilengines.com/web/oil-engines-ltd/products/power-gen/genset/png/gas-generators/250-kva-natural-gas-genset" },
    { fuel:"gas", name:"500 kVA Natural Gas Generator", model:"KG4-500WS NG1", kva:500, kw:400, voltage:"230V", phase:"Three Phase", frequency:"50Hz", engine:"DV12TA NG1", noise:"<75 dB(A)", emission:"CPCB IV+", weight:"7800 kg", dimensions:"6518 × 2123 × 2708 mm", alternator:"94.6% efficiency, Class H insulation", image:"https://www.kirloskaroilengines.com/documents/6887317/6992883/805+x+675+px-Png_250.png/4f9fe1ad-8a52-418a-9341-11cb09bc1fc2?version=1.0", sourceUrl:"https://www.kirloskaroilengines.com/web/oil-engines-ltd/products/power-gen/genset/png/gas-generators/500-kva-natural-gas-genset" }
  ];

  function esc(s){ return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }

  function cardHTML(p){
    var emissionBadge = p.emission === "CPCB IV+" ? '<span class="ks-badge emission">CPCB IV+</span>' : '';
    var media = p.image ? '<img src="'+esc(p.image)+'" alt="'+esc(p.name)+'" loading="lazy" onerror="this.parentElement.classList.add(\'no-image\');this.remove();">' : '';
    var altLine = p.alternator ? '<div><span class="ico">🔧</span>'+esc(p.alternator)+'</div>' : '';

    return ''
      + '<div class="ks-card">'
      +   '<div class="ks-media">'
      +     media
      +     '<span class="ks-no-image-text">Image unavailable</span>'
      +     '<span class="ks-badge fuel '+p.fuel+'">'+p.fuel+'</span>'
      +     emissionBadge
      +   '</div>'
      +   '<div class="ks-body">'
      +     '<h3 class="ks-name">'+esc(p.name)+'</h3>'
      +     '<p class="ks-model">'+esc(p.model)+'</p>'
      +     '<div class="ks-specs">'
      +       '<div><span class="ico">⚡</span>'+p.kva+' KVA / '+p.kw+' kW</div>'
      +       '<div><span class="ico">🔊</span>'+esc(p.noise)+'</div>'
      +       '<div><span class="ico">⚙️</span>'+esc(p.engine)+'</div>'
      +       '<div><span class="ico">🔌</span>'+esc(p.voltage)+' | '+esc(p.phase)+'</div>'
      +       '<div><span class="ico">📋</span>'+esc(p.emission)+'</div>'
      +       altLine
      +     '</div>'
      +     '<div class="ks-divider"></div>'
      +     '<div class="ks-actions">'
      +       '<a class="ks-btn primary" href="#contact">Get Quote</a>'
      +       '<a class="ks-btn outline" href="'+esc(p.sourceUrl)+'" target="_blank" rel="noopener">View Details</a>'
      +     '</div>'
      +   '</div>'
      + '</div>';
  }

  ["diesel","petrol","gas"].forEach(function(fuel){
    var wrapper = document.querySelector('.ks-swiper[data-fuel="'+fuel+'"] .swiper-wrapper');
    if(!wrapper) return;
    var items = gensets.filter(function(p){ return p.fuel === fuel; });
    wrapper.innerHTML = items.map(function(p){ return '<div class="swiper-slide">'+cardHTML(p)+'</div>'; }).join('');
  });

  var swiperInstances = {};

  function initSwiper(fuel){
    var el = document.querySelector('.ks-swiper[data-fuel="'+fuel+'"]');
    if(!el) return;
    swiperInstances[fuel] = new Swiper(el, {
      loop: true,
      spaceBetween: 20,
      slidesPerView: 1,
      autoplay: { delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true },
      navigation: {
        nextEl: el.querySelector('.swiper-button-next'),
        prevEl: el.querySelector('.swiper-button-prev')
      },
      pagination: {
        el: el.querySelector('.swiper-pagination'),
        clickable: true
      },
      breakpoints: {
        0:    { slidesPerView: 1, slidesPerGroup: 1 },
        768:  { slidesPerView: 2, slidesPerGroup: 1 },
        1025: { slidesPerView: 3, slidesPerGroup: 1 }
      }
    });
  }

  function destroySwiper(fuel){
    if(swiperInstances[fuel]){
      swiperInstances[fuel].destroy(true, true);
      delete swiperInstances[fuel];
    }
  }

  initSwiper('diesel');

  var tabs = document.querySelectorAll('#product-showcase .ks-tab');
  var panels = document.querySelectorAll('#product-showcase .ks-panel');

  tabs.forEach(function(tab){
    tab.addEventListener('click', function(){
      var fuel = tab.getAttribute('data-fuel');
      if(tab.classList.contains('active')) return;

      tabs.forEach(function(t){ t.classList.remove('active'); t.setAttribute('aria-selected','false'); });
      tab.classList.add('active'); tab.setAttribute('aria-selected','true');

      panels.forEach(function(panel){
        var isTarget = panel.getAttribute('data-fuel') === fuel;
        if(isTarget){
          panel.classList.add('active');
          requestAnimationFrame(function(){ panel.classList.add('fade-in'); });
          destroySwiper(fuel);
          initSwiper(fuel);
        } else {
          panel.classList.remove('active','fade-in');
          destroySwiper(panel.getAttribute('data-fuel'));
        }
      });
    });
  });
})();
