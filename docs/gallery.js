for (const gallery of document.querySelectorAll('.gallery')) {
  const stage = gallery.querySelector('.stage');
  const image = stage.querySelector('img');
  const original = gallery.querySelector('figcaption a');
  const caption = gallery.querySelector('.caption');
  const slides = [...gallery.querySelectorAll('.strip a')];

  function select(slide) {
    const thumb = slide.querySelector('img');
    for (const other of slides) other.removeAttribute('aria-current');
    slide.setAttribute('aria-current', 'true');
    stage.href = original.href = image.src = slide.getAttribute('href');
    image.alt = thumb.alt;
    caption.textContent = slide.title;
    gallery.querySelector(".source").textContent = slide.dataset.source;
  }

  for (const slide of slides) {
    slide.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      select(slide);
    });
    slide.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      const offset = event.key === 'ArrowLeft' ? -1 : 1;
      const next = slides[(slides.indexOf(slide) + offset + slides.length) % slides.length];
      next.focus();
      select(next);
    });
  }
}
