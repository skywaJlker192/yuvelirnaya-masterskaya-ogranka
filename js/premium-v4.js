(() => {
  'use strict';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const hero = document.querySelector('.reference-hero');
  const art = document.querySelector('.reference-hero-photo img');

  // Very restrained pointer movement: the artwork responds without distracting from the headline.
  if (hero && art && finePointer && !reduce) {
    hero.addEventListener('pointermove', (event) => {
      const rect = hero.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      art.style.transform = `scale(1.045) translate3d(${x * -8}px,${y * -6}px,0)`;
    }, { passive: true });
    hero.addEventListener('pointerleave', () => { art.style.transform = ''; }, { passive: true });
  }

  // Premium content entrance; all content remains visible when reduced motion is enabled.
  const targets = document.querySelectorAll('[data-premium-reveal]');
  if (!reduce && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const delay = Number(entry.target.dataset.delay || 0);
        entry.target.style.transitionDelay = `${delay}ms`;
        entry.target.classList.add('premium-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    targets.forEach((element) => observer.observe(element));
  } else {
    targets.forEach((element) => element.classList.add('premium-visible'));
  }
})();
