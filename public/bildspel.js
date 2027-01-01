// Startsidans bildspel. Bilderna blandas vid varje besök.
const games = {
  'roslagen-rally': ['Roslagen Rally', {
    hopp: 'Rallybilen i luften ovanför ett blått tåg, på väg mot en träramp',
    'is-norrsken': 'Bil på blank is under grönt norrsken',
    'is-sol': 'Röd bil på isen mot en låg sol',
    kyrka: 'Bil på väg mot en vit kyrka i kvällsljus',
    regn: 'Grön och gul bil på grusväg i höstskog, i regn',
    regnbage: 'Bilen i regn i skymningen med en regnbåge över skogen',
    tunnel: 'Gul bil i en tunnel med lila ljus',
  }],
  '3d-kontoret': ['3D-kontoret', {
    'kontor-brandbil': 'Brandbil med blåljus på väg ut ur en brandstation i rött tegel',
    'kontor-flygplan': 'Gult flygplan över en gräsbana med Kaknästornet i bakgrunden',
    'kontor-host': 'Blå spårvagn framför Nordiska museet och gula höstträd',
    'kontor-korsbar': 'Körsbärsträd i full blom längs en gräsmatta',
    'kontor-kvall': 'Strandvägen och Nybroviken i lila kvällsljus',
    'kontor-platta': 'Helikopter på en upplyst platta på ett snöigt tak i skymningen',
    'kontor-vinter': 'Snötäckta tak i gryningsljus sedda från luften',
  }],
  roslagsbanan: ['Kör Roslagsbanan', {
    'bana-bom': 'Plankorsning i snö med fällda bommar och hjulspår över vägen',
    'bana-front': 'Blått tåg snett framifrån, med stor vindruta',
    'bana-natt': 'Tågets front i mörker med tända lyktor och skylten 27 Kårsta',
    'bana-ormsta': 'Blått tåg med snö på taket vid en plattform i skymningen',
    'bana-rals': 'Räls i motljus vid solnedgång, med en blank strimma i mitten',
    'bana-signal': 'Grön och röd signal vid spåret i skymningen',
    'bana-x10p-front': 'Äldre blått tåg framifrån med tre frontrutor och skylten 27 Kårsta',
    'bana-x10p-morker': 'Äldre blått tåg i mörker med tända lyktor och ljus i kupén',
  }, 1600],
};
const deck = Object.entries(games).flatMap(([page, [game, list, max = 1920]]) => Object.entries(list).map(([file, alt]) => ({ page, game, file, alt, max })));
for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [deck[i], deck[j]] = [deck[j], deck[i]]; }

const boxes = [...document.querySelectorAll('.film')];
boxes.forEach((box, n) => {
  const mine = deck.filter((_, i) => i % boxes.length === n), button = box.querySelector('button'), link = box.querySelector('a');
  let at = -1, seen = false, busy = false, wanted = !matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData;
  async function next() {
    if (busy || !wanted || !seen || document.hidden) return;
    busy = true;
    const old = box.querySelector('img'), img = old.cloneNode(), s = mine[at = (at + 1) % mine.length], url = (w) => `/bilder/${s.file}-${w}.webp`;
    img.removeAttribute('fetchpriority'); img.loading = 'eager'; img.className = 'hero in'; img.alt = s.alt;
    img.srcset = [480, 960, s.max].map((w) => `${url(w)} ${w}w`).join(', '); img.src = url(960);
    try {
      await img.decode();
      old.after(img);
      img.getBoundingClientRect(); // så att intoningen börjar från genomskinlig
      img.classList.add('on');
      link.textContent = s.game; link.href = `/${s.page}/`;
      setTimeout(() => { old.remove(); img.className = 'hero'; busy = false; }, 1300);
    } catch { busy = false; } // bilden gick inte att hämta, nästa varv tar nästa
  }
  const label = () => { button.textContent = wanted ? 'Pausa' : 'Fortsätt'; };
  button.addEventListener('click', () => { wanted = !wanted; label(); next(); });
  label(); button.hidden = false;
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe(box);
  setInterval(next, 6000);
});
