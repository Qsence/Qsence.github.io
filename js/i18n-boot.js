/**
 * 同步首屏 boot：仅在「页面静态语言 ≠ 访客语言」时隐藏 body，避免英文闪一下再切译文。
 * 由各页 head 内联同逻辑副本调用；此文件便于维护对照。
 */
(function () {
  'use strict';
  try {
    if (/Googlebot|Google-InspectionTool|bingbot|BingPreview|Slurp|DuckDuckBot|YandexBot|Yandex|Baiduspider|Bytespider|Applebot|GPTBot|ClaudeBot|CCBot|PetalBot|SemrushBot|AhrefsBot|DotBot/i.test(navigator.userAgent || '')) {
      return;
    }
    var h = document.documentElement;
    var p = location.pathname || '';
    var pageRu = p === '/ru' || p.indexOf('/ru/') === 0;
    var pageLang = pageRu ? 'ru' : 'en';
    var lang = null;
    var m = location.search.match(/[?&]lang=([^&]+)/);
    if (m) lang = decodeURIComponent(m[1]);
    if (!lang && pageRu) lang = 'ru';
    if (!lang) {
      try { lang = localStorage.getItem('qs-lang') || null; } catch (e) { /* */ }
    }
    if (!lang && typeof navigator !== 'undefined') {
      var list = navigator.languages && navigator.languages.length
        ? navigator.languages
        : [navigator.language || navigator.userLanguage || ''];
      for (var i = 0; i < list.length; i++) {
        var lower = String(list[i] || '').toLowerCase();
        if (!lower) continue;
        if (lower.indexOf('zh-tw') === 0 || lower.indexOf('zh-hk') === 0 || lower.indexOf('zh-hant') === 0) { lang = 'zh-TW'; break; }
        if (lower.indexOf('zh') === 0) { lang = 'zh'; break; }
        if (lower.indexOf('pt') === 0) { lang = 'pt-BR'; break; }
        if (lower.indexOf('es') === 0) { lang = 'es'; break; }
        if (lower.indexOf('it') === 0) { lang = 'it'; break; }
        if (lower.indexOf('ar') === 0) { lang = 'ar'; break; }
        if (lower.indexOf('ru') === 0) { lang = 'ru'; break; }
        if (lower.indexOf('th') === 0) { lang = 'th'; break; }
        if (lower.indexOf('ja') === 0) { lang = 'ja'; break; }
        if (lower.indexOf('ko') === 0) { lang = 'ko'; break; }
        if (lower.indexOf('vi') === 0) { lang = 'vi'; break; }
        if (lower.indexOf('id') === 0) { lang = 'id'; break; }
        if (lower.indexOf('de') === 0) { lang = 'de'; break; }
        if (lower.indexOf('fr') === 0) { lang = 'fr'; break; }
        if (lower.indexOf('hi') === 0) { lang = 'hi'; break; }
      }
    }
    if (!lang || lang === pageLang) return;
    h.classList.add('i18n-pending');
    if (lang === 'ar') {
      h.dir = 'rtl';
      h.lang = 'ar';
    }
    setTimeout(function () {
      h.classList.remove('i18n-pending');
      h.classList.add('i18n-ready');
    }, 2500);
  } catch (e) { /* */ }
})();
