(() => {
  'use strict';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  // Consistent reveal rhythm on all page types. Content remains visible without motion.
  const targets = document.querySelectorAll('[data-v5-reveal]');
  if (!reduce && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const delay = Number(entry.target.dataset.delay || 0);
        entry.target.style.transitionDelay = `${delay}ms`;
        entry.target.classList.add('v5-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });
    targets.forEach((el) => observer.observe(el));
  } else {
    targets.forEach((el) => el.classList.add('v5-visible'));
  }

  // Restrained image parallax for the homepage and image-led inner hero areas.
  if (finePointer && !reduce) {
    document.querySelectorAll('.reference-hero, .workshop-hero-v5, .contacts-hero-v5').forEach((hero) => {
      const image = hero.querySelector('.reference-hero-photo img, .workshop-hero-image img, .contacts-hero-photo img');
      if (!image) return;
      hero.addEventListener('pointermove', (event) => {
        const rect = hero.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        image.style.transform = `scale(1.025) translate3d(${x * -7}px,${y * -5}px,0)`;
      }, { passive: true });
      hero.addEventListener('pointerleave', () => { image.style.transform = ''; }, { passive: true });
    });
  }

  // Pre-select workshop when a visitor comes from the workshop page.
  const query = new URLSearchParams(window.location.search);
  const leadType = query.get('lead_type');
  const leadSelect = document.querySelector('#lead-form select[name="lead_type"]');
  if (leadSelect && (leadType === 'workshop' || leadType === 'fitting')) leadSelect.value = leadType;

  // Escape closes the catalogue quick-view modal created by site.js.
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      document.querySelector('#product-modal')?.classList.remove('is-open');
      document.body.classList.remove('modal-open');
    }
  });
})();
