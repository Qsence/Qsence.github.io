/**
 * Google Analytics 4 · 留空 SITE_GA4_ID 则不加载
 * 在 js/i18n-config.js 中设置 SITE_GA4_ID = 'G-XXXXXXXXXX'
 */
const SiteAnalytics = (function () {
  'use strict';

  const GA_ID = (typeof SITE_GA4_ID !== 'undefined' && SITE_GA4_ID) ? SITE_GA4_ID : '';
  const METRICA_ID = (typeof SITE_METRICA_ID !== 'undefined' && SITE_METRICA_ID) ? String(SITE_METRICA_ID) : '';

  function initMetrica() {
    if (!METRICA_ID || typeof window === 'undefined') return;
    if (window.__ymLoaded) return;
    window.__ymLoaded = true;
    (function (m, e, t, r, i, k, a) {
      m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); };
      m[i].l = 1 * new Date();
      for (var j = 0; j < document.scripts.length; j++) { if (document.scripts[j].src === r) { return; } }
      k = e.createElement(t); a = e.getElementsByTagName(t)[0]; k.async = 1; k.src = r; a.parentNode.insertBefore(k, a);
    })(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js', 'ym');
    window.ym(Number(METRICA_ID), 'init', {
      ssr: true,
      clickmap: true,
      trackLinks: true,
      accurateTrackBounce: true,
      webvisor: true,
      ecommerce: 'dataLayer',
    });
  }

  function init() {
    initMetrica();
    if (!GA_ID || typeof window === 'undefined') return;
    if (window.__ga4Loaded) return;
    window.__ga4Loaded = true;

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());

    const debug = /(?:\?|&)ga_debug=1(?:&|$)/.test(location.search);
    window.gtag('config', GA_ID, {
      send_page_view: true,
      debug_mode: debug,
    });

    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
    document.head.appendChild(s);
  }

  function event(name, params) {
    if (!GA_ID) return;
    const payload = { ...(params || {}), send_to: GA_ID };
    if (typeof window.gtag === 'function') {
      window.gtag('event', name, payload);
      return;
    }
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(['event', name, payload]);
  }

  return { init, event };
})();

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => SiteAnalytics.init());
} else {
  SiteAnalytics.init();
}
