// Tågen som snurrar. Filen hämtas hel när tåget syns, eftersom servern inte kan hoppa i en video och man ska kunna dra i den.
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData;
for (const box of document.querySelectorAll('.snurr')) {
  const video = box.querySelector('video'), button = box.querySelector('button');
  let wanted = !calm, seen = false, loading = null, from = null, goal = null;
  const label = () => { button.textContent = wanted ? 'Pausa' : 'Snurra'; };
  const load = () => (loading ??= fetch(video.dataset.src).then((r) => { if (!r.ok) throw r.status; return r.blob(); }).then((b) => { video.src = URL.createObjectURL(b); }).catch(() => { button.hidden = true; }));
  async function sync() {
    if (seen && (wanted || from)) await load();
    if (wanted && seen && !from && video.src) video.play().catch((e) => { if (e.name === 'NotAllowedError') { wanted = false; label(); } }); else video.pause();
  }
  const seek = () => { if (goal !== null && !video.seeking && video.duration) { video.currentTime = goal; goal = null; } };
  video.addEventListener('seeked', seek);
  video.addEventListener('pointerdown', (e) => { if (e.button) return; from = { x: e.clientX, t: video.currentTime }; video.setPointerCapture(e.pointerId); sync(); });
  video.addEventListener('pointermove', (e) => {
    if (!from || !video.duration) return;
    const d = video.duration, t = from.t - ((e.clientX - from.x) / video.clientWidth) * d * 0.6;
    goal = ((t % d) + d) % d; seek();
  });
  for (const end of ['pointerup', 'pointercancel']) video.addEventListener(end, () => { from = null; sync(); });
  button.addEventListener('click', () => { wanted = !wanted; label(); sync(); });
  label(); button.hidden = false;
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; sync(); }).observe(box);
}
