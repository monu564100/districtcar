/**
 * District Car Conversion & GA4 Analytics Tracker
 * Plug your Google Analytics 4 Measurement ID below (e.g. 'G-XXXXXXXXXX') once created.
 * Tracks: call_click, whatsapp_click, app_store_click, booking_form_start, booking_form_submit
 */
(function () {
  window.DC_GA4_ID = window.DC_GA4_ID || '';
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;

  if (window.DC_GA4_ID && /^G-[A-Z0-9]+$/i.test(window.DC_GA4_ID)) {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(window.DC_GA4_ID);
    document.head.appendChild(s);
    gtag('js', new Date());
    gtag('config', window.DC_GA4_ID, { anonymize_ip: true });
  }

  function inferRouteSlug() {
    var p = (window.location.pathname || '/').replace(/\.html$/, '');
    if (p === '/' || p === '') return 'home';
    return p.replace(/^\/+|\/+$/g, '').replace(/\//g, ':');
  }

  window.dcTrackEvent = function (eventName, extra) {
    var payload = Object.assign({
      page_path: window.location.pathname || '/',
      route: inferRouteSlug(),
      event_category: 'booking_conversion'
    }, extra || {});
    try {
      window.dataLayer.push(Object.assign({ event: eventName }, payload));
      if (typeof window.gtag === 'function' && window.DC_GA4_ID) {
        window.gtag('event', eventName, payload);
      }
    } catch (e) {}
  };

  document.addEventListener('click', function (e) {
    var a = e.target.closest('a, button');
    if (!a) return;
    var href = (a.getAttribute('href') || '').trim();
    if (href.indexOf('tel:') === 0) {
      window.dcTrackEvent('call_click', { link_url: href });
    } else if (href.indexOf('wa.me') !== -1 || href.indexOf('api.whatsapp.com') !== -1) {
      window.dcTrackEvent('whatsapp_click', { link_url: href.slice(0, 120) });
    } else if (href.indexOf('play.google.com/store') !== -1 || href === '/customer' || href === '../customer' || href.endsWith('/customer')) {
      window.dcTrackEvent('app_store_click', { link_url: href });
    }
  }, true);

  document.addEventListener('focusin', function (e) {
    var form = e.target && e.target.closest && e.target.closest('form');
    if (form && !form.dataset.dcFormStarted) {
      form.dataset.dcFormStarted = '1';
      window.dcTrackEvent('booking_form_start', { form_id: form.id || 'unnamed_form' });
    }
  });

  document.addEventListener('submit', function (e) {
    var form = e.target;
    if (form && form.tagName === 'FORM') {
      window.dcTrackEvent('booking_form_submit', { form_id: form.id || 'unnamed_form' });
    }
  });
})();
