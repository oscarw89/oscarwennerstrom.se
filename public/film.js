// Videon hämtas först när sidan är klar. Den som har bett om mindre rörelse eller sparar data får stillbilden och kan starta själv.
const box = document.querySelector('.film'), video = box.querySelector('video'), button = box.querySelector('button');
let wanted = !matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData, seen = false;
const file = `/film/vinter-${innerWidth * Math.min(devicePixelRatio, 2) > 1000 ? 1600 : 960}`;
let av1 = video.canPlayType('video/mp4; codecs="av01.0.08M.08"') === 'probably';
const label = () => { button.textContent = wanted ? 'Pausa' : 'Spela'; };
function sync() {
  if (wanted && seen) {
    if (!video.src) video.src = `${file}${av1 ? '-av1' : ''}.mp4`;
    video.hidden = false;
    video.play().catch((e) => { if (e.name === 'NotAllowedError') { wanted = false; label(); } });
  } else video.pause();
}
video.addEventListener('playing', () => video.classList.add('on'));
video.addEventListener('error', () => {
  if (av1) { av1 = false; video.src = `${file}.mp4`; sync(); } else video.hidden = button.hidden = true;
});
button.addEventListener('click', () => { wanted = !wanted; label(); sync(); });
addEventListener('load', () => {
  label(); button.hidden = false;
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; sync(); }).observe(box);
});
