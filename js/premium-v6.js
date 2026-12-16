(() => {
  'use strict';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  // Controlled, subtle parallax for the hero imagery only on desktop pointers.
  if (finePointer && !reduce) {
    document.querySelectorAll('.reference-hero, .workshop-hero-v5, .contacts-hero-v5, .collection-hero-v5, .constructor-hero-v5').forEach((hero) => {
      const image = hero.querySelector('.reference-hero-photo img, .workshop-hero-image img, .contacts-hero-photo img, .collection-hero-art img, .constructor-hero-art img');
      if (!image) return;
      hero.addEventListener('pointermove', (event) => {
        const rect = hero.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;
        image.style.translate = `${x * -7}px ${y * -5}px`;
      }, { passive: true });
      hero.addEventListener('pointerleave', () => { image.style.translate = '0 0'; }, { passive: true });
    });
  }
  // V6 reveal layer; if IntersectionObserver is unavailable, content remains visible.
  const nodes = document.querySelectorAll('[data-v6-reveal]');
  if (!reduce && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('v6-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: .12, rootMargin: '0px 0px -24px 0px' });
    nodes.forEach((node) => observer.observe(node));
  } else nodes.forEach((node) => node.classList.add('v6-visible'));
})();
