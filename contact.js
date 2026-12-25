(() => {
  const EMAIL = ''; // ← put your email address between the quotes
  const $$ = s => document.querySelectorAll(s);
  const mail = document.querySelector('.mail');

  if (EMAIL) {
    $$('[data-email]').forEach(a => { a.href = 'mailto:' + EMAIL; if (a.hasAttribute('data-full')) a.textContent = EMAIL; });
    mail.href = 'mailto:' + EMAIL; mail.removeAttribute('target'); mail.setAttribute('aria-label', 'Email me');
  }
  document.querySelector('#year').textContent = new Date().getFullYear();

  // Footer index, built from the same project data as the cards.
  const [a, b] = $$('.index ol');
  let n = 0;
  const add = (list, text, id) => {
    const li = document.createElement('li');
    li.innerHTML = `<a href="#${id}"></a><span>${String(++n).padStart(2, '0')}</span>`;
    li.firstChild.textContent = text;
    list.append(li);
  };
  PROJECTS.forEach(g => add(a, g.title, g.id));
  add(a, 'FAQ', 'faq');
  PROJECTS.forEach(g => g.items.forEach(p => add(b, p.name, g.id)));

  // Link hover: each letter rolls down and is replaced by itself, on enter and on leave.
  // Letters are drawn on an overlay at their exact positions, so the layout never shifts.
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    $$('.foot a, .pitch a, .what a').forEach(el => {
      let layer, run = 0;
      const stop = () => { if (layer) layer.remove(); layer = null; el.style.color = ''; };
      const roll = e => {
        if (e.pointerType !== 'mouse') return;
        stop();
        const id = ++run, cs = getComputedStyle(el), node = el.firstChild, range = document.createRange();
        layer = document.createElement('span');
        layer.className = 'roll';
        layer.setAttribute('aria-hidden', 'true');
        for (const p of ['fontFamily', 'fontSize', 'fontWeight', 'letterSpacing', 'textTransform', 'color']) layer.style[p] = cs[p];
        const done = [...node.data].map((char, i) => {
          if (!char.trim()) return;
          range.setStart(node, i); range.setEnd(node, i + 1);
          const r = range.getBoundingClientRect(), h = parseFloat(cs.fontSize) * 1.02, box = document.createElement('span'), strip = document.createElement('span');
          box.style.cssText = `left:${r.left + scrollX}px;top:${r.top + scrollY + (r.height - h) / 2}px;width:${r.width}px;height:${h}px`;
          for (let k = 0; k < 2; k++) {
            const c = strip.appendChild(document.createElement('span'));
            c.textContent = char;
            c.style.height = c.style.lineHeight = h + 'px';
          }
          layer.append(box); box.append(strip);
          return strip;
        }).filter(Boolean);
        document.body.append(layer);
        el.style.color = 'transparent';
        Promise.all(done.map(strip => strip.animate(
          [{ transform: 'translateY(-50%)' }, { transform: 'translateY(0)' }],
          { duration: 320, delay: Math.random() * 150, easing: 'cubic-bezier(.22,.7,.3,1)', fill: 'both' }
        ).finished)).then(() => { if (id === run) stop(); }, () => {});
      };
      el.addEventListener('pointerenter', roll);
      el.addEventListener('pointerleave', roll);
    });
  }

  if ('IntersectionObserver' in window) {
    const watch = (sel, cls) => new IntersectionObserver(([e]) => mail.classList.toggle(cls, e.isIntersecting), { rootMargin: '0px 0px -15% 0px' })
      .observe(document.querySelector(sel));
    watch('.contact', 'keep');
    watch('.foot', 'gone');
  }
  // On phones the icon would cover the large hero name, so it waits until the hero has scrolled away.
  if ('IntersectionObserver' in window && matchMedia('(max-width: 800px)').matches) {
    new IntersectionObserver(([e]) => mail.classList.toggle('hidden-hero', e.isIntersecting), { threshold: 0.25 })
      .observe(document.querySelector('.hero'));
  }
  mail.querySelector('svg').insertAdjacentHTML('beforeend', '<path class="heart" d="M32 34C22 27 23 20 28 20Q31 20 32 24Q33 20 36 20C41 20 42 27 32 34Z"/>');
})();
