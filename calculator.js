(function(){
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Shared number-tween helper (rAF + easeOutExpo) ---------- */
  function easeOutExpo(t){ return t === 1 ? 1 : 1 - Math.pow(2, -10 * t); }

  function tweenValue(el, toValue, duration, formatter){
    var fromValue = typeof el._tweenCurrent === 'number' ? el._tweenCurrent : 0;
    if(reduceMotion){
      el.textContent = formatter(toValue);
      el._tweenCurrent = toValue;
      return;
    }
    if(el._tweenHandle) cancelAnimationFrame(el._tweenHandle);
    var start = null;
    function step(ts){
      if(start === null) start = ts;
      var p = Math.min(1, (ts - start) / duration);
      var val = fromValue + (toValue - fromValue) * easeOutExpo(p);
      el._tweenCurrent = val;
      el.textContent = formatter(val);
      if(p < 1){ el._tweenHandle = requestAnimationFrame(step); }
      else { el._tweenCurrent = toValue; el._tweenHandle = null; }
    }
    el._tweenHandle = requestAnimationFrame(step);
  }

  /* ---------- Appliance load calculator ---------- */
  var APPLIANCES = [
    { id:'lights',    label:'LED Lights / Tubes',    watt:15,   icon:'💡' },
    { id:'fans',      label:'Ceiling Fans',          watt:75,   icon:'🌀' },
    { id:'fridge',    label:'Refrigerator',          watt:150,  icon:'🧊' },
    { id:'ac_inv',    label:'AC – Inverter (1.5 Ton)', watt:1200, icon:'❄️' },
    { id:'ac_old',    label:'AC – Non-Inverter (1.5 Ton)', watt:1800, icon:'❄️' },
    { id:'tv',        label:'Television',            watt:120,  icon:'📺' },
    { id:'motor',     label:'Water Motor / Pump',    watt:750,  icon:'💧' },
    { id:'pressure_pump', label:'Water Pressure Pump', watt:500, icon:'🚿' },
    { id:'washer',    label:'Washing Machine',       watt:500,  icon:'🧺' },
    { id:'computer',  label:'Computer + Wi-Fi',      watt:200,  icon:'💻' },
    { id:'microwave', label:'Microwave / Oven',      watt:1200, icon:'🍽️' },
    { id:'mixer',     label:'Mixer Grinder',         watt:500,  icon:'⚙️' },
    { id:'chimney',   label:'Kitchen Chimney',       watt:800,  icon:'💨' },
    { id:'exhaust',   label:'Exhaust Fan',           watt:75,   icon:'🌬️' }
  ];
  var STANDARD_KVA = [3.5,5,6.3,7.5,10,15,20,25,30,40,58.5,62.5,82.5,125,200,320,500,1000];
  var state = {};
  var recommendedKvaLabel = '';

  var grid = document.getElementById('applianceGrid');
  var calcEmpty = document.getElementById('calcEmpty');
  var calcFigures = document.getElementById('calcFigures');
  var calcCta = document.getElementById('calcCta');
  var figLoad = document.getElementById('figLoad');
  var figKva = document.getElementById('figKva');
  var calcReset = document.getElementById('calcReset');

  function esc(s){ return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }

  function renderAppliances(){
    if(!grid) return;
    grid.innerHTML = APPLIANCES.map(function(a){
      state[a.id] = { on:false, qty:0 };
      return ''
        + '<div class="appliance" data-id="'+a.id+'">'
        +   '<span class="appliance-check">✓</span>'
        +   '<span class="appliance-icon">'+a.icon+'</span>'
        +   '<b>'+esc(a.label)+'</b>'
        +   '<small>'+a.watt+'W each</small>'
        +   '<span class="qty"><button type="button" data-step="-1" aria-label="Decrease '+esc(a.label)+' quantity">−</button><span data-qty>0</span><button type="button" data-step="1" aria-label="Increase '+esc(a.label)+' quantity">+</button></span>'
        + '</div>';
    }).join('');
  }

  function kvaFor(watts){
    var runningKva = watts / 800; // watts -> kVA at ~0.8 power factor
    var recommended = runningKva * 1.25; // headroom for motor/compressor starting surge
    for(var i=0;i<STANDARD_KVA.length;i++){
      if(STANDARD_KVA[i] >= recommended) return STANDARD_KVA[i];
    }
    return STANDARD_KVA[STANDARD_KVA.length-1] + '+';
  }

  function recalc(){
    var watts = 0;
    APPLIANCES.forEach(function(a){
      var s = state[a.id];
      if(s && s.on) watts += a.watt * s.qty;
    });

    if(watts <= 0){
      calcEmpty.style.display = 'block';
      calcFigures.style.display = 'none';
      calcCta.style.display = 'none';
      recommendedKvaLabel = '';
      tweenValue(figLoad, 0, 400, function(v){ return Math.round(v).toLocaleString('en-IN'); });
      figKva.textContent = '—';
      figKva._tweenCurrent = 0;
      if(figKva._tweenHandle){ cancelAnimationFrame(figKva._tweenHandle); figKva._tweenHandle = null; }
      return;
    }

    var kva = kvaFor(watts);
    recommendedKvaLabel = kva;
    calcEmpty.style.display = 'none';
    calcFigures.style.display = 'flex';
    calcCta.style.display = 'inline-flex';

    tweenValue(figLoad, watts, 400, function(v){ return Math.round(v).toLocaleString('en-IN'); });

    var kvaSuffix = (typeof kva === 'string' && kva.indexOf('+') > -1) ? '+' : '';
    tweenValue(figKva, parseFloat(kva), 400, function(v){
      var r = Math.round(v * 10) / 10;
      return (r % 1 === 0 ? String(r) : r.toFixed(1)) + kvaSuffix;
    });
  }

  if(grid){
    renderAppliances();
    grid.addEventListener('click', function(e){
      var stepBtn = e.target.closest('[data-step]');
      if(!stepBtn) return;
      var tile = e.target.closest('.appliance');
      if(!tile) return;
      var id = tile.getAttribute('data-id');
      var s = state[id];

      var delta = parseInt(stepBtn.getAttribute('data-step'), 10);
      s.qty = Math.max(0, Math.min(20, s.qty + delta));
      s.on = s.qty > 0;
      tile.querySelector('[data-qty]').textContent = s.qty;
      tile.classList.toggle('on', s.on);
      recalc();
    });
  }

  if(calcReset){
    calcReset.addEventListener('click', function(){
      APPLIANCES.forEach(function(a){ state[a.id] = { on:false, qty:0 }; });
      grid.querySelectorAll('.appliance').forEach(function(tile){
        tile.classList.remove('on');
        var q = tile.querySelector('[data-qty]');
        if(q) q.textContent = '0';
      });
      recalc();
    });
  }

  if(calcCta){
    calcCta.addEventListener('click', function(){
      var msgField = document.querySelector('#quote-form textarea[name="message"]');
      if(msgField && !msgField.value && recommendedKvaLabel){
        msgField.value = 'Based on the power calculator, I need a generator of approximately ' + recommendedKvaLabel + ' kVA.';
      }
    });
  }
})();
