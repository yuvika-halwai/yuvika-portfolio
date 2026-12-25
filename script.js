const $ = s => document.querySelector(s), body = document.body;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const intro = $('.intro'), tag = $('.tag'), out = tag.querySelector('span');
let timers = [];
const at = (ms, fn) => timers.push(setTimeout(fn, ms));

function type(i = 0) {
  out.textContent = tag.dataset.type.slice(0, i);
  if (i < tag.dataset.type.length) setTimeout(type, 22, i + 1);
}
function reveal() { body.classList.add('on'); setTimeout(type, 400); }
function openShutter(wait) {
  intro.classList.add('shut');
  at(450, () => intro.classList.add('open'));
  at(1100, () => intro.remove());
  at(wait, reveal);
}

if (still) { body.classList.add('on'); out.textContent = tag.dataset.type; intro.remove(); }
else {
  const shots = intro.querySelectorAll('img'), word = intro.querySelector('b');
  ['', 'SCREENS', '', 'PACKAGING', '', 'BRANDS'].forEach((w, i) => at(i * 320, () => {
    shots.forEach((s, n) => s.classList.toggle('show', !w && n === i / 2));
    word.textContent = w;
  }));
  at(1950, () => openShutter(1700));
  intro.onclick = () => { timers.forEach(clearTimeout); openShutter(500); };

  let seed = 1;
  setInterval(() => $('#noise').setAttribute('seed', seed = seed % 3 + 1), 220);
}

const menu = $('.menu');
$('.burger').onclick = () => menu.showModal();
$('.close').onclick = () => menu.close();

if (!still && matchMedia('(pointer: fine)').matches) {
  const dots = Array.from({ length: 6 }, (_, i) => {
    const el = $('.trail').appendChild(document.createElement('i'));
    el.style.cssText = `width:${11 - i * 1.5}px;height:${11 - i * 1.5}px;opacity:${1 - i * .15};translate:-99px`;
    return { el, x: -99, y: -99 };
  });
  let mx = -99, my = -99;
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; });
  (function follow() {
    let x = mx, y = my;
    for (const d of dots) {
      d.x += (x - d.x) * .4; d.y += (y - d.y) * .4;
      d.el.style.translate = `${d.x - 5}px ${d.y - 5}px`;
      x = d.x; y = d.y;
    }
    requestAnimationFrame(follow);
  })();
}
