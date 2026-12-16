/* Единая точка GA4. До создания собственного ресурса сохраняется безопасный placeholder. */
(() => {
  'use strict';
  const GA_MEASUREMENT_ID = 'G-XXXXXXXXXX';
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function(){ window.dataLayer.push(arguments); };
  window.gtag('js', new Date());

  const validId = /^G-[A-Z0-9]{6,}$/.test(GA_MEASUREMENT_ID) && !GA_MEASUREMENT_ID.includes('X');
  if (validId) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    document.head.appendChild(script);
    window.gtag('config', GA_MEASUREMENT_ID, { send_page_view: true });
  } else {
    console.info('[Огранка] GA4 ID ещё не настроен. События доступны для подключения после создания ресурса.');
  }

  const emit = (name, params = {}) => {
    if (!/^[a-z][a-z0-9_]{0,39}$/.test(name)) return;
    const safe = {};
    for (const [key, value] of Object.entries(params)) {
      if (value === undefined || value === null) continue;
      const val = String(value).slice(0, 100);
      if (/^(name|phone|email|full_name|address)$/i.test(key)) continue;
      safe[key] = val;
    }
    window.gtag('event', name, safe);
    document.dispatchEvent(new CustomEvent('ogranka:analytics', { detail: { name, params: safe } }));
  };
  window.ogrankaTrack = emit;

  document.addEventListener('click', (event) => {
    const el = event.target.closest('[data-event]');
    if (!el) return;
    const name = el.dataset.event;
    const map = {
      button_name: el.dataset.buttonName,
      page_section: el.dataset.pageSection,
      item_id: el.dataset.itemId,
      contact_type: el.dataset.contactType,
      messenger: el.dataset.messenger,
      network: el.dataset.network
    };
    emit(name, map);
  });

  // Enhanced measurement is expected to collect page_view, scroll, outbound click,
  // file_download, form_start and form_submit after the GA4 web stream is connected.
})();
