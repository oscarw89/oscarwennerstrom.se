// Tågen som snurrar. Filen hämtas hel när tåget syns, eftersom servern inte kan hoppa i en video och man ska kunna dra i den.
const sparse = navigator.connection?.saveData, calm = matchMedia('(prefers-reduced-motion: reduce)').matches || sparse;
const stor = document.querySelector('.stor'), trains = [];
let at = 0;
for (const [i, box] of document.querySelectorAll('.snurr').entries()) {
  const video = box.querySelector('video'), button = box.querySelector('.paus'), open = box.querySelector('.stort');
  let wanted = !calm, seen = false, loading = null, from = null, goal = null, dragged = false;
  const label = () => { button.textContent = wanted ? 'Pausa' : 'Snurra'; button.classList.toggle('on', wanted); };
  const get = (file) => fetch(file).then((r) => { if (!r.ok) throw r.status; return r.blob(); }).then((b) => URL.createObjectURL(b));
  const load = () => (loading ??= get(video.dataset.src).then((url) => { video.src = url; }).catch(() => { button.hidden = true; }));
  const visible = () => (stor.open ? stor.contains(video) : seen);
  async function sync() {
    if (visible() && (wanted || from)) await load();
    if (wanted && visible() && !from && video.src) video.play().catch((e) => { if (e.name === 'NotAllowedError') { wanted = false; label(); } }); else video.pause();
  }
  // På stora skärmar byts filmen mot en skarpare. En stillbild ligger bakom tills den visar samma vinkel.
  let sharp = sparse;
  async function sharpen() {
    if (sharp || innerWidth * devicePixelRatio < 1400) return;
    sharp = true;
    await load();
    const url = await get(video.dataset.src.replace('.mp4', '-1920.mp4')).catch(() => null);
    if (!url || !video.src) return;
    const still = document.createElement('canvas');
    if (video.videoWidth && stor.contains(video)) {
      still.dataset.src = video.dataset.src; // samma storlek som filmen
      still.width = video.videoWidth; still.height = video.videoHeight;
      still.getContext('2d').drawImage(video, 0, 0);
      stor.prepend(still);
      video.removeAttribute('poster');
    }
    const t = video.currentTime;
    video.addEventListener('loadedmetadata', () => { video.currentTime = t; }, { once: true });
    video.addEventListener('seeked', () => { still.remove(); sync(); }, { once: true });
    URL.revokeObjectURL(video.src);
    video.src = url;
  }
  const seek = () => { if (goal !== null && !video.seeking && video.duration) { video.currentTime = goal; goal = null; } };
  video.addEventListener('seeked', seek);
  video.addEventListener('pointerdown', (e) => { if (e.button) return; dragged = false; from = { x: e.clientX, t: video.currentTime }; video.setPointerCapture(e.pointerId); sync(); });
  video.addEventListener('pointermove', (e) => {
    if (!from) return;
    dragged ||= Math.abs(e.clientX - from.x) > 5;
    if (!dragged || !video.duration) return;
    const d = video.duration, t = from.t - ((e.clientX - from.x) / video.clientWidth) * d * 0.6;
    goal = ((t % d) + d) % d; seek();
  });
  for (const end of ['pointerup', 'pointercancel']) video.addEventListener(end, () => { from = null; sync(); });
  video.addEventListener('click', () => { if (!dragged && !stor.open) show(i); });
  open.addEventListener('click', () => show(i));
  button.addEventListener('click', () => { wanted = !wanted; label(); sync(); });
  label(); button.hidden = open.hidden = false;
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; sync(); }).observe(box);
  trains.push({ box, video, button, open, sync, sharpen });
}
// I helskärm flyttas videon och pausknappen till dialogen, så att tåget fortsätter från samma vinkel.
function putBack() {
  const { box, video, button } = trains[at], home = box.querySelector('div');
  home.prepend(video); home.append(button);
}
function show(i) {
  putBack();
  at = (i + trains.length) % trains.length;
  const { box, video, button } = trains[at];
  stor.prepend(video); stor.append(button);
  stor.querySelector('p').textContent = box.querySelector('figcaption').textContent;
  if (!stor.open) stor.showModal();
  for (const t of trains) t.sync();
  trains[at].sharpen();
}
stor.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (b?.dataset.step) show(at + +b.dataset.step); else if (b?.matches('.shut')) stor.close();
});
stor.addEventListener('keydown', (e) => {
  const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
  if (step) { e.preventDefault(); show(at + step); }
});
stor.addEventListener('close', () => { putBack(); for (const t of trains) t.sync(); trains[at].open.focus(); });
