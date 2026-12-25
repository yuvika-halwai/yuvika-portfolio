// Builds the expandable Internship & Experience entries from experience-data.js.
(() => {
  const list = document.querySelector('#experience .exp-list');
  const make = (tag, cls, text) => Object.assign(document.createElement(tag), { className: cls || '', textContent: text || '' });

  EXPERIENCE.forEach((e, i) => {
    const item = make('li', 'exp-item');
    const panelId = 'exp-panel-' + (i + 1);

    // Entries without a work description are shown as static rows: no toggle, no empty panel.
    const expandable = Boolean(e.work);
    const head = make(expandable ? 'button' : 'div', expandable ? 'exp-head' : 'exp-head static');
    if (expandable) {
      head.type = 'button';
      head.setAttribute('aria-expanded', 'false');
      head.setAttribute('aria-controls', panelId);
    }

    // The mark keeps the grid aligned even when it is empty.
    const mark = make('span', 'exp-mark', expandable ? '+' : '');
    mark.setAttribute('aria-hidden', 'true');
    const meta = make('span', 'exp-meta');
    meta.append(make('span', 'exp-role', e.role));
    [e.duration, e.status].filter(Boolean).forEach(t => meta.append(make('span', 'exp-when', t)));
    head.append(make('span', 'exp-num', String(i + 1).padStart(2, '0')), make('span', 'exp-org', e.org), meta, mark);

    const panel = make('div', 'exp-panel');
    panel.id = panelId;
    const inner = make('div', 'exp-inner');
    inner.append(make('p', '', e.work));
    panel.append(inner);

    if (expandable) {
      // Clicking an open entry collapses it; clicking a closed one opens it.
      head.onclick = () => {
        const open = head.getAttribute('aria-expanded') !== 'true';
        head.setAttribute('aria-expanded', String(open));
        panel.classList.toggle('open', open);
        mark.textContent = open ? '–' : '+';
      };
    }

    item.append(head, ...(expandable ? [panel] : []));
    list.append(item);
  });
})();
