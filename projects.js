(() => {
  const root = document.querySelector('#work');
  const make = (tag, cls, text) => Object.assign(document.createElement(tag), { className: cls, textContent: text || '' });
  const seen = 'IntersectionObserver' in window && new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); }
  }), { threshold: .15 });
  let n = 0;

  for (const group of PROJECTS) {
    const section = make('section', 'category');
    section.id = group.id;
    const list = make('ul', 'cards');
    for (const p of group.items) {
      const item = make('li', `slot-card v${n++ % 3}`);
      const card = make(p.url ? 'a' : 'button', 'card');
      if (p.url) { card.href = p.url; if (p.url.startsWith('http://') || p.url.startsWith('https://')) { card.target = '_blank'; card.rel = 'noopener noreferrer'; } } else card.type = 'button';
      const note = make('span', 'note', '[ open ]');
      card.append(make('span', 'tag', group.tag), make('strong', '', p.name), note);
      if (!p.url) card.onclick = () => { note.textContent = 'case study coming soon'; };
      item.append(card);
      list.append(item);
      if (seen) { item.classList.add('wait'); seen.observe(item); }
    }
    section.append(make('h2', '', group.title), list);
    root.append(section);
  }

  // As on the reference, the header steps away once you scroll.
  const header = document.querySelector('header');
  addEventListener('scroll', () => header.classList.toggle('away', scrollY > 80), { passive: true });

  const menu = document.querySelector('.menu');
  menu.querySelectorAll('li').forEach((li, i) => {
    const a = make('a', '', li.textContent);
    a.href = '#' + PROJECTS[i].id;
    a.onclick = () => menu.close();
    li.replaceChildren(a);
  });
})();
