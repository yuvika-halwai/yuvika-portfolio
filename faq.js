(() => {
  if (!('IntersectionObserver' in window)) return;
  const fade = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.remove('wait'); fade.unobserve(e.target); }
  }), { threshold: .1 });
  document.querySelectorAll('.faq .fade').forEach(el => { el.classList.add('wait'); fade.observe(el); });
  const mail = document.querySelector('.mail');
  new IntersectionObserver(([e]) => mail.classList.toggle('show', e.isIntersecting), { rootMargin: '0px 0px -30% 0px' })
    .observe(document.querySelector('.faq'));
})();
