// Öppnar bilder och kartor i helskärm. Utan skript går länkarna direkt till bilden.
const viewer = document.querySelector('.viewer'), big = viewer.querySelector('img'), text = viewer.querySelector('p');
let links = [], at = 0, from = null;
const file = (a) => (a.dataset.hog && innerHeight > innerWidth ? a.dataset.hog : a.href); // kartorna finns även för stående mobil
function show(i) {
  at = (i + links.length) % links.length;
  const a = links[at];
  big.src = file(a);
  big.alt = a.querySelector('img')?.alt ?? `Karta över ${a.textContent}`;
  text.textContent = a.textContent + (a.dataset.hog ? '. © OpenStreetMap' : '');
  for (const d of [1, -1]) new Image().src = file(links[(at + d + links.length) % links.length]);
}
for (const list of document.querySelectorAll('[data-visa]')) list.addEventListener('click', (e) => {
  const a = e.target.closest('a:not([rel])'); // länkar med rel går till fotots källa och licens
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  links = [...list.querySelectorAll('a:not([rel])')];
  show(links.indexOf(a));
  viewer.showModal();
});
viewer.addEventListener('click', (e) => {
  const step = e.target.closest('button')?.dataset.step;
  if (step) show(at + +step); else if (e.target !== text) viewer.close();
});
viewer.addEventListener('keydown', (e) => {
  const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
  if (step) { e.preventDefault(); show(at + step); }
});
viewer.addEventListener('close', () => { links[at].focus(); big.removeAttribute('src'); });
// Svep i sidled. Två fingrar zoomar, och då byts inte bilden.
viewer.addEventListener('touchstart', (e) => { from = e.touches.length === 1 && (visualViewport?.scale ?? 1) < 1.05 ? e.touches[0] : null; }, { passive: true });
viewer.addEventListener('touchend', (e) => {
  if (!from) return;
  const dx = e.changedTouches[0].clientX - from.clientX, dy = e.changedTouches[0].clientY - from.clientY;
  from = null;
  if (Math.abs(dx) > 50 && Math.abs(dx) > 2 * Math.abs(dy)) show(at - Math.sign(dx));
});
addEventListener('resize', () => { if (viewer.open && big.src !== file(links[at])) big.src = file(links[at]); });

const strip = document.querySelector('.strip'), arrows = document.querySelector('.arrows');
if (arrows) arrows.hidden = false; // sidor utan bildband har inga pilar
arrows?.addEventListener('click', (e) => {
  const step = +e.target.closest('button')?.dataset.step;
  if (step) strip.scrollBy({ left: step * (strip.children[1].offsetLeft - strip.children[0].offsetLeft) });
});
