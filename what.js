// What I Do, matched to the reference recording.
// 1) Blur and fade depend only on where a name is on screen, so they pause and reverse with the scroll.
// 2) While the left column is pinned, mouse-wheel scrolling glides to a stop.
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const section = document.querySelector('#what');
  const items = section.querySelectorAll('.services li');

  // [position on screen (0 top, 1 bottom), opacity]: estimates from the reference recording audit
  const CURVE = [[.40, 1], [.50, .8], [.60, .6], [.70, .45], [.80, .3], [.90, .25], [1, 0]];
  const opacityAt = y => {
    if (y <= CURVE[0][0]) return 1;
    for (let i = 1; i < CURVE.length; i++) {
      const [a, va] = CURVE[i - 1], [b, vb] = CURVE[i];
      if (y <= b) return va + (vb - va) * (y - a) / (b - a);
    }
    return 0;
  };
  const paint = () => items.forEach(li => {
    const r = li.getBoundingClientRect();
    const o = opacityAt((r.top + r.height / 2) / innerHeight);
    li.style.opacity = o.toFixed(3);
    li.style.filter = o < 1 ? `blur(${((1 - o) * Math.max(8, innerWidth * .005)).toFixed(1)}px)` : '';
  });
  addEventListener('scroll', paint, { passive: true });
  addEventListener('resize', paint);
  paint();

  let target = 0, current = 0, last = 0, frame = 0;
  const stop = () => { cancelAnimationFrame(frame); frame = 0; };
  const glide = now => {
    // Something else moved the page (scrollbar, keys, a link): let it.
    if (Math.abs(scrollY - current) > 3) return stop();
    current += (target - current) * (1 - Math.pow(.6, (now - last) / 100));
    last = now;
    if (Math.abs(target - current) < .5) current = target;
    scrollTo({ top: current, behavior: 'instant' });
    frame = current === target ? 0 : requestAnimationFrame(glide);
  };
  addEventListener('wheel', e => {
    const r = section.getBoundingClientRect();
    if (e.ctrlKey || r.top > 0 || r.bottom < innerHeight) return stop();
    e.preventDefault();
    if (!frame) { target = current = scrollY; last = performance.now(); frame = requestAnimationFrame(glide); }
    const step = e.deltaY * (e.deltaMode === 1 ? 40 : 1);
    target = Math.min(Math.max(target + step, 0), document.documentElement.scrollHeight - innerHeight);
  }, { passive: false });
})();
