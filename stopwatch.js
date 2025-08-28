// Simple, accurate stopwatch with laps
let startTime = 0;
let elapsed = 0;
let running = false;
let rafId = null;

const display = document.getElementById('display');
const lapsEl = document.getElementById('laps');
const startBtn = document.getElementById('start');
const lapBtn = document.getElementById('lap');
const stopBtn = document.getElementById('stop');
const resetBtn = document.getElementById('reset');

function fmt(ms){
  const totalMs = Math.floor(ms);
  const hours = Math.floor(totalMs / 3600000);
  const minutes = Math.floor((totalMs % 3600000) / 60000);
  const seconds = Math.floor((totalMs % 60000) / 1000);
  const millis = totalMs % 1000;
  const pad = n => n.toString().padStart(2,'0');
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}.${millis.toString().padStart(3,'0')}`;
}

function tick(){
  if (!running) return;
  const now = performance.now();
  const ms = (now - startTime) + elapsed;
  display.textContent = fmt(ms);
  rafId = requestAnimationFrame(tick);
}

startBtn.addEventListener('click', ()=>{
  if (running) return;
  running = true;
  startTime = performance.now();
  rafId = requestAnimationFrame(tick);
});

stopBtn.addEventListener('click', ()=>{
  if (!running) return;
  running = false;
  cancelAnimationFrame(rafId);
  const now = performance.now();
  elapsed += (now - startTime);
  display.textContent = fmt(elapsed);
});

resetBtn.addEventListener('click', ()=>{
  running = false;
  cancelAnimationFrame(rafId);
  startTime = 0; elapsed = 0;
  display.textContent = '00:00:00.000';
  lapsEl.innerHTML = '';
});

lapBtn.addEventListener('click', ()=>{
  const current = running ? fmt((performance.now()-startTime)+elapsed) : fmt(elapsed);
  const li = document.createElement('li');
  li.textContent = current;
  lapsEl.appendChild(li);
});
