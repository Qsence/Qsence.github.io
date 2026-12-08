/**
 * 企业动态详情 · 按当前语言替换标题与正文
 */
(function () {
  'use strict';

  function currentLang() {
    try {
      const q = new URLSearchParams(location.search).get('lang');
      if (q) return q;
      const path = String(location.pathname || '').replace(/\/$/, '') || '/';
      if (path === '/ru' || path.startsWith('/ru/')) return 'ru';
      if (typeof I18n !== 'undefined' && I18n.getCurrentLang) return I18n.getCurrentLang();
      const stored = localStorage.getItem('qs-lang');
      if (stored) return stored;
    } catch (_) { /* ignore */ }
    return 'en';
  }

  function postIdFromPath() {
    const m = location.pathname.match(/\/about\/news\/([^/.]+)/);
    return m ? decodeURIComponent(m[1]) : null;
  }

  function apply() {
    const id = postIdFromPath();
    if (!id || typeof getNewsPostById !== 'function' || typeof getNewsLocale !== 'function') return;
    const post = getNewsPostById(id);
    if (!post) return;
    const lang = currentLang();
    const loc = getNewsLocale(post, lang);
    if (!loc) return;

    document.documentElement.lang = lang === 'zh-TW' ? 'zh-Hant' : lang.split('-')[0];
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    const h1 = document.querySelector('.blog-article h1');
    const body = document.querySelector('.blog-article-body');
    const img = document.querySelector('.blog-article-hero img');

    if (h1) h1.textContent = loc.title;
    if (body && Array.isArray(loc.paragraphs)) {
      body.innerHTML = loc.paragraphs.map((p) => `<p>${p}</p>`).join('') + (loc.html || '');
    }
    if (img) {
      const coverAlt = (post.imageAlt && (post.imageAlt[lang] || post.imageAlt.en || post.imageAlt.zh)) || loc.title;
      img.alt = coverAlt;
      img.title = coverAlt;
    }
    document.title = `${loc.title} | Qianshuo`;
  }

  document.addEventListener('langchange', apply);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', apply);
  } else {
    apply();
  }
})();
