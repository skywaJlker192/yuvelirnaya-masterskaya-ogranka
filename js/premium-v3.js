(() => {
  'use strict';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  // Delicate parallax on the hero jewel; disabled for touch and reduced-motion users.
  const hero = document.querySelector('.hero-v2');
  const art = document.querySelector('.hero-art');
  if (hero && art && finePointer && !reduce) {
    hero.addEventListener('pointermove', (event) => {
      const rect = hero.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      art.style.setProperty('--pointer-x', `${x * 9}px`);
      art.style.setProperty('--pointer-y', `${y * 7}px`);
    }, { passive: true });
    hero.addEventListener('pointerleave', () => {
      art.style.setProperty('--pointer-x', '0px');
      art.style.setProperty('--pointer-y', '0px');
    }, { passive: true });
  }

  // Reveal sections and product cards as they enter the viewport.
  const revealTargets = document.querySelectorAll('.product-card, .process-card, .size-method, .story-visual, .promo-art, .price-card, .lead-form, .contact-aside');
  if (!reduce && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('premium-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });
    revealTargets.forEach((element) => observer.observe(element));
  } else {
    revealTargets.forEach((element) => element.classList.add('premium-visible'));
  }
})();
