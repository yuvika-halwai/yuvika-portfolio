// Resume download: the PDF is public and downloaded directly through the link in the section.
(() => {
  const link = document.querySelector('.resume-download');
  if (!link) return;
  link.addEventListener('click', () => {
    link.setAttribute('aria-label', 'Download resume PDF');
  });
})();
