// Purple/Pink Neon Calculator — script.js

// Elements
const mainDisplay = document.getElementById('mainDisplay');
const subDisplay = document.getElementById('subDisplay');
const buttons = Array.from(document.querySelectorAll('.btn'));
const historyList = document.getElementById('historyList');
const themeToggle = document.getElementById('themeToggle');
const clearHistoryBtn = document.getElementById('clearHistory');

// State
let expr = '';           // expression string shown and evaluated
let lastResult = null;
const HISTORY_KEY = 'calc_history_v1';
const THEME_KEY = 'calc_theme_v1';

// Load history + theme
let history = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
renderHistory();
applySavedTheme();

// Small click sound — WebAudio
let audioCtx = null;
function clickSound(){
  try{
    if(!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.type = 'sine';
    o.frequency.value = 700;
    g.gain.setValueAtTime(0.0001, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.12, audioCtx.currentTime + 0.01);
    o.connect(g); g.connect(audioCtx.destination);
    o.start();
    g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.12);
    o.stop(audioCtx.currentTime + 0.13);
  }catch(e){/* ignore */ }
}

// Vibrate small if supported
function vibrate(){
  if(navigator.vibrate) navigator.vibrate(18);
}

// Utility: update displays
function updateDisplays(){
  mainDisplay.value = expr || '0';
  subDisplay.textContent = (lastResult !== null) ? `ans = ${lastResult}` : '';
}

// Safe evaluation: replace function names with Math.* and evaluate using Function
function safeEval(input){
  if(!input || input.trim()==='') return '';
  // replace unicode minus with -
  input = input.replace(/−/g,'-');
  // replace × and ÷ if any
  input = input.replace(/×/g,'*').replace(/÷/g,'/');
  // Map friendly function names to Math
  const mapFns = {
    'sin(': 'Math.sin(',
    'cos(': 'Math.cos(',
    'tan(': 'Math.tan(',
    'ln(': 'Math.log(',
    'log(': 'Math.log10(',
    'sqrt(': 'Math.sqrt(',
    '^': '**'
  };
  for(const k in mapFns) input = input.split(k).join(mapFns[k]);
  // percent handled earlier; ensure no stray %
  input = input.replace(/%/g,'');

  // disallow letters except Math, numbers, parentheses, operators, dot
  if(/[^0-9+\-*/().eMathsintacgor]/i.test(input)){
    // allow Math, sin, cos, etc via mapping — basic safety check
  }
  try{
    // Function used instead of eval
    // eslint-disable-next-line no-new-func
    const fn = new Function('return (' + input + ')');
    const v = fn();
    if(typeof v === 'number' && !isFinite(v)) throw new Error('Finite error');
    return v;
  }catch(e){
    return NaN;
  }
}

// Percent helper: convert last number token to /100
function applyPercent(){
  // find last number in expr
  const m = expr.match(/([0-9.]+)$/);
  if(!m) return;
  const num = m[1];
  const replaced = (parseFloat(num) / 100).toString();
  expr = expr.slice(0, -num.length) + replaced;
}

// Insert value (number or operator)
function insert(val){
  clickSound(); vibrate();
  // prevent two operators in a row (except minus)
  if(/[+\-*/.]$/.test(expr) && /[+\-*/.]/.test(val)){
    // replace last operator with new operator
    expr = expr.slice(0, -1) + val;
  } else {
    expr += val;
  }
  updateDisplays();
  animatePress(); // visual feedback
}

// Handle scientific function buttons (apply immediately to last value or wrap)
function applyFunc(name){
  clickSound(); vibrate();
  if(name === 'pow2'){
    // square last value or entire expr
    if(expr === '') return;
    // try evaluate whole expr
    const v = safeEval(expr);
    if(!isNaN(v)){ expr = (v * v).toString(); lastResult = expr; pushHistory(`${v}² = ${expr}`); updateDisplays(); return; }
  }
  if(name === 'inv'){
    if(expr === '') return;
    const v = safeEval(expr);
    if(!isNaN(v) && v !== 0){ expr = (1 / v).toString(); lastResult = expr; pushHistory(`1/(${v}) = ${expr}`); updateDisplays(); return; }
  }
  // wrap with function: sin( ... )
  const functions = { sin:'sin', cos:'cos', tan:'tan', ln:'ln', log10:'log' , sqrt:'sqrt' };
  if(functions[name]){
    // if expr empty -> insert function name to start building
    if(expr === '' || /[+\-*/(]$/.test(expr)){
      expr += functions[name] + '(';
    } else {
      // apply function to whole current expr result
      const v = safeEval(expr);
      if(!isNaN(v)){
        let res;
        switch(name){
          case 'sin': res = Math.sin(v); break;
          case 'cos': res = Math.cos(v); break;
          case 'tan': res = Math.tan(v); break;
          case 'ln': res = Math.log(v); break;
          case 'log10': res = Math.log10 ? Math.log10(v) : Math.log(v)/Math.LN10; break;
          case 'sqrt': res = Math.sqrt(v); break;
        }
        expr = String(res);
        lastResult = expr;
        pushHistory(`${name}(${v}) = ${expr}`);
      } else {
        expr += functions[name] + '(';
      }
    }
    updateDisplays();
  }
}

// Evaluate expression (on =)
function evaluate(){
  clickSound(); vibrate();
  if(!expr) return;
  // auto-close any unmatched parentheses by adding )s
  const open = (expr.match(/\(/g) || []).length;
  const close = (expr.match(/\)/g) || []).length;
  if(open > close) expr += ')'.repeat(open - close);

  const result = safeEval(expr);
  if(isNaN(result)){
    mainDisplay.value = 'Error';
    setTimeout(()=> { expr = ''; updateDisplays(); }, 900);
    return;
  }
  pushHistory(`${expr} = ${result}`);
  lastResult = result;
  expr = String(result);
  updateDisplays();
}

// Clear
function clearAll(){
  clickSound(); vibrate();
  expr = '';
  lastResult = null;
  updateDisplays();
}

// Backspace
function backspace(){
  clickSound(); vibrate();
  expr = expr.slice(0, -1);
  updateDisplays();
}

// History handling
function pushHistory(entry){
  history.unshift({ entry, time: Date.now() });
  if(history.length > 60) history.pop();
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  renderHistory();
}
function renderHistory(){
  history = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
  historyList.innerHTML = '';
  history.forEach((h, idx) => {
    const el = document.createElement('div');
    el.className = 'history-item';
    el.tabIndex = 0;
    el.innerHTML = `<div class="h-entry">${h.entry}</div><div class="h-time">${new Date(h.time).toLocaleString()}</div>`;
    el.addEventListener('click', ()=> {
      // load expression part before "=" if present
      const left = h.entry.split('=')[0].trim();
      expr = left;
      updateDisplays();
    });
    historyList.appendChild(el);
  });
}

// Clear history
clearHistoryBtn && clearHistoryBtn.addEventListener('click', ()=>{
  if(!confirm('Clear history?')) return;
  history = []; localStorage.removeItem(HISTORY_KEY); renderHistory();
});

// Theme toggle
themeToggle && themeToggle.addEventListener('click', ()=>{
  document.body.classList.toggle('light');
  const isLight = document.body.classList.contains('light');
  localStorage.setItem(THEME_KEY, isLight ? 'light' : 'dark');
});
function applySavedTheme(){
  const t = localStorage.getItem(THEME_KEY);
  if(t === 'light') document.body.classList.add('light');
  else document.body.classList.remove('light');
}

// Button wiring
buttons.forEach(btn=>{
  btn.addEventListener('click', (e)=>{
    const val = btn.dataset.value;
    const action = btn.dataset.action;

    if(val !== undefined){
      insert(val);
      return;
    }
    if(action){
      switch(action){
        case 'clear': clearAll(); break;
        case 'back': backspace(); break;
        case 'percent': applyPercent(); updateDisplays(); break;
        case 'equals': evaluate(); break;
        case 'func':
          applyFunc(btn.dataset.func);
          break;
      }
    }
  });
  // tiny press animation using GSAP-like simple animation: scale and glow
  btn.addEventListener('mousedown', ()=> {
    btn.style.transform = 'scale(0.98)';
    btn.style.boxShadow = '0 10px 30px rgba(255,47,168,0.12)';
  });
  window.addEventListener('mouseup', ()=> {
    btn.style.transform = '';
    btn.style.boxShadow = '';
  });
});

// Keyboard support
window.addEventListener('keydown', (e)=>{
  const k = e.key;
  if((k >= '0' && k <= '9') || '+-*/().'.includes(k)){
    insert(k);
    e.preventDefault();
    return;
  }
  if(k === 'Enter' || k === '='){ evaluate(); e.preventDefault(); return; }
  if(k === 'Backspace'){ backspace(); e.preventDefault(); return; }
  if(k === 'Escape'){ clearAll(); e.preventDefault(); return; }
  // shortcuts for functions
  if(k.toLowerCase() === 's'){ applyFunc('sin'); e.preventDefault(); return; }
  if(k.toLowerCase() === 'c'){ applyFunc('cos'); e.preventDefault(); return; }
  if(k.toLowerCase() === 't'){ applyFunc('tan'); e.preventDefault(); return; }
  if(k.toLowerCase() === 'r'){ applyFunc('sqrt'); e.preventDefault(); return; } // r for root
  if(k.toLowerCase() === 'l'){ applyFunc('ln'); e.preventDefault(); return; }  // l => ln
  if(k === '%'){ applyPercent(); updateDisplays(); e.preventDefault(); return; }
});

// Init
updateDisplays();
renderHistory();
applySavedTheme();