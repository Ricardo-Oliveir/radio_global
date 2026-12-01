// Ícone da aba animado (equalizador) enquanto uma rádio toca. Chrome/Safari não animam GIF no ícone da aba,
// então desenhamos quadros num canvas e trocamos o ícone. Respeita prefers-reduced-motion.
const links = () => [...document.querySelectorAll('link[rel~="icon"]:not([data-anim])')];
let timer = 0, t = 0, saved = null, dyn = null, cv = null;
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
function frame(){
  if (!cv){ cv = document.createElement('canvas'); cv.width = cv.height = 64; }
  const c = cv.getContext('2d'); if (!c) return null;
  c.clearRect(0, 0, 64, 64);
  c.fillStyle = '#070b17'; c.beginPath(); c.roundRect(0, 0, 64, 64, 14); c.fill();
  const g = c.createLinearGradient(8, 8, 56, 56); g.addColorStop(0, '#6cb2ff'); g.addColorStop(1, '#3b6df0');
  c.strokeStyle = g; c.lineWidth = 3.5; c.beginPath(); c.arc(32, 32, 27, 0, 7); c.stroke();
  const n = 5, w = 6, gap = 3.5, x0 = 32 - (n * w + (n - 1) * gap) / 2;
  for (let i = 0; i < n; i++){
    const hgt = 10 + 26 * (0.5 + 0.5 * Math.sin(t * 1.1 + i * 1.3)) * (0.6 + 0.4 * Math.sin(t * .37 + i));
    c.fillStyle = i % 2 ? '#ff5d73' : '#ff8a9b';
    c.beginPath(); c.roundRect(x0 + i * (w + gap), 32 - hgt / 2, w, hgt, 2.5); c.fill();
  }
  return cv.toDataURL('image/png');
}
function tick(){ t += 1; const u = frame(); if (u && dyn) dyn.href = u; }
export function animateFavicon(on){
  on = !!on && !reduce.matches;
  if (on === !!timer) return;
  if (on){
    saved = links(); saved.forEach(l => l.remove());
    dyn = document.createElement('link'); dyn.rel = 'icon'; dyn.type = 'image/png'; dyn.sizes = '64x64'; dyn.dataset.anim = '1';
    document.head.appendChild(dyn); tick(); timer = setInterval(tick, 220);
  } else {
    clearInterval(timer); timer = 0; if (dyn) dyn.remove(); dyn = null;
    (saved || []).forEach(l => document.head.appendChild(l)); saved = null;
  }
}
