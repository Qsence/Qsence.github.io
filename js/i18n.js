/**
 * Qianshuo · i18n 引擎
 * 语言优先级：?lang= → 手动选择 → 访问国家 → 浏览器语言 → 英语
 */
const I18n = (function () {
  const bundles = {};
  let currentLang = DEFAULT_LANG;
  let geoPromise = null;

  function register(code, strings) {
    bundles[code] = strings;
  }

  function init() {
    if (window.__LOCALE_en) register('en', window.__LOCALE_en);
    if (window.LOCALE_BUNDLE) {
      Object.entries(window.LOCALE_BUNDLE).forEach(([k, v]) => register(k, v));
    }
    if (typeof PRODUCT_UI_I18N !== 'undefined') {
      Object.entries(PRODUCT_UI_I18N).forEach(([lang, extra]) => {
        register(lang, { ...(bundles[lang] || {}), ...extra });
      });
    }
    if (typeof BLOG_UI_I18N !== 'undefined') {
      Object.entries(BLOG_UI_I18N).forEach(([lang, extra]) => {
        register(lang, { ...(bundles[lang] || {}), ...extra });
      });
    }
    if (window.LOCALE_UI_EXTRA) {
      Object.entries(window.LOCALE_UI_EXTRA).forEach(([lang, extra]) => {
        register(lang, { ...(bundles[lang] || {}), ...extra });
      });
    }
  }

  function isCrawler() {
    try {
      return /Googlebot|Google-InspectionTool|bingbot|BingPreview|Slurp|DuckDuckBot|YandexBot|Yandex|Baiduspider|Bytespider|Applebot|GPTBot|ClaudeBot|CCBot|PetalBot|SemrushBot|AhrefsBot|DotBot/i.test(navigator.userAgent);
    } catch (_) {
      return false;
    }
  }

  function isSupported(code) {
    return LANGUAGES.some((l) => l.code === code);
  }

  function isManual() {
    try {
      return localStorage.getItem(LANG_MANUAL_KEY) === '1';
    } catch (_) {
      return false;
    }
  }

  function setManual(flag) {
    try {
      if (flag) localStorage.setItem(LANG_MANUAL_KEY, '1');
      else localStorage.removeItem(LANG_MANUAL_KEY);
    } catch (_) { /* private mode */ }
  }

  function leafPath(pathname) {
    let p = String(pathname || '/').replace(/\/$/, '') || '/';
    while (p === '/ru' || p.startsWith('/ru/')) {
      p = p.replace(/^\/ru(?=\/|$)/, '') || '/';
    }
    p = p.replace(/\/index\.html$/i, '').replace(/\.html$/i, '');
    return p || '/';
  }

  function pathForLang(lang, pathname) {
    const leaf = leafPath(pathname);
    if (lang === 'ru') {
      return leaf === '/' ? '/ru' : `/ru${leaf.startsWith('/') ? leaf : `/${leaf}`}`;
    }
    return leaf === '/' ? '/' : leaf;
  }

  function urlLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const code = params.get('lang');
      if (code && isSupported(code)) return code;
      const path = String(window.location.pathname || '').replace(/\/$/, '') || '/';
      if (path === '/ru' || path.startsWith('/ru/')) return 'ru';
      return null;
    } catch (_) {
      return null;
    }
  }

  /** 浏览器语言列表 → 站点语言（长码优先，避免 zh-TW 误匹配成 zh） */
  function matchBrowserLang() {
    const list = [];
    try {
      if (Array.isArray(navigator.languages)) list.push(...navigator.languages);
    } catch (_) { /* */ }
    try {
      if (navigator.language) list.push(navigator.language);
      if (navigator.userLanguage) list.push(navigator.userLanguage);
    } catch (_) { /* */ }

    const normalized = list
      .filter(Boolean)
      .map((s) => String(s).replace(/_/g, '-').trim())
      .filter(Boolean);

    for (const raw of normalized) {
      const lower = raw.toLowerCase();
      // 精确 / 区域码
      if (lower === 'zh-tw' || lower === 'zh-hant' || lower.startsWith('zh-tw') || lower.startsWith('zh-hk') || lower.startsWith('zh-mo')) {
        return 'zh-TW';
      }
      if (lower === 'zh-cn' || lower === 'zh-hans' || lower === 'zh-sg' || lower === 'zh') {
        return 'zh';
      }
      if (lower.startsWith('pt')) return 'pt-BR';
      if (lower.startsWith('zh-hans')) return 'zh';
      if (lower.startsWith('zh-hant')) return 'zh-TW';

      // 完整 code 匹配（如 pt-BR）
      const exact = LANGUAGES.find((l) => l.code.toLowerCase() === lower);
      if (exact) return exact.code;

      // 主语言码匹配（按码长降序，先 zh-TW 再 zh）
      const sorted = [...LANGUAGES].sort((a, b) => b.code.length - a.code.length);
      const prefix = sorted.find((l) => lower === l.code.toLowerCase() || lower.startsWith(l.code.toLowerCase() + '-'));
      if (prefix) return prefix.code;

      const primary = lower.split('-')[0];
      const byPrimary = LANGUAGES.find((l) => l.code.toLowerCase() === primary || l.code.toLowerCase().startsWith(primary + '-'));
      if (byPrimary) {
        if (primary === 'zh') return 'zh';
        if (primary === 'pt') return 'pt-BR';
        return byPrimary.code;
      }
    }
    return null;
  }

  function langFromCountry(countryCode) {
    if (!countryCode) return null;
    const cc = String(countryCode).toUpperCase();
    const mapped = typeof COUNTRY_LANG !== 'undefined' ? COUNTRY_LANG[cc] : null;
    return mapped && isSupported(mapped) ? mapped : null;
  }

  /**
   * 同步语言：URL > 手动记忆 > 浏览器 > 默认
   *（国家检测为异步，见 detectGeoAndApply）
   */
  function getLang() {
    const fromUrl = urlLang();
    if (fromUrl) return fromUrl;

    if (isManual()) {
      try {
        const saved = localStorage.getItem(LANG_STORAGE_KEY);
        if (saved && isSupported(saved)) return saved;
      } catch (_) { /* */ }
    }

    const browser = matchBrowserLang();
    if (browser) return browser;

    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved && isSupported(saved)) return saved;
    } catch (_) { /* */ }

    return DEFAULT_LANG;
  }

  function fetchCountryCode() {
    if (geoPromise) return geoPromise;
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = setTimeout(() => { try { ctrl && ctrl.abort(); } catch (_) { /* */ } }, 2500);

    geoPromise = fetch('https://get.geojs.io/v1/ip/country.json', {
      signal: ctrl ? ctrl.signal : undefined,
      cache: 'no-store',
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        clearTimeout(timer);
        const code = data && (data.country || data.country_code || data.countryCode);
        return code ? String(code).toUpperCase() : null;
      })
      .catch(() => {
        clearTimeout(timer);
        return null;
      });

    return geoPromise;
  }

  /**
   * 按访问 IP 所在国家切换语言（无 ?lang=、非手动选择时）
   */
  function detectGeoAndApply() {
    if (isCrawler() || urlLang() || isManual()) return Promise.resolve(currentLang);

    return fetchCountryCode().then((cc) => {
      if (urlLang() || isManual()) return currentLang;
      const geoLang = langFromCountry(cc);
      if (geoLang && geoLang !== currentLang) {
        apply(geoLang, { manual: false });
      }
      return currentLang;
    });
  }

  /** 首屏防闪：boot 加了 i18n-pending 后，在语言/导航就绪时揭开 */
  function revealI18n() {
    try {
      const html = document.documentElement;
      html.classList.remove('i18n-pending');
      html.classList.add('i18n-ready');
    } catch (_) { /* */ }
  }

  /**
   * 启动：同步应用语言并立刻揭开首屏；国家检测异步精修（不再挡住显示）
   */
  function start() {
    apply(getLang(), { manual: false });
    revealI18n();
    detectGeoAndApply();
    return currentLang;
  }

  function t(key) {
    const s = bundles[currentLang] || bundles[DEFAULT_LANG] || {};
    return s[key] ?? bundles[DEFAULT_LANG]?.[key] ?? key;
  }

  function apply(lang, opts) {
    if (!isSupported(lang)) lang = DEFAULT_LANG;
    const options = opts || {};
    currentLang = lang;

    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
      if (options.manual === true) setManual(true);
    } catch (_) { /* */ }

    const meta = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

    document.documentElement.lang = lang === 'zh-TW' ? 'zh-Hant' : lang.split('-')[0];
    document.documentElement.dir = meta.dir || 'ltr';
    document.body.classList.toggle('rtl', meta.dir === 'rtl');

    const p = leafPath(window.location.pathname);
    const skipI18nTitle = /^\/(products|blog|about\/news|oem|contact)(\/|\.html|$)/i.test(p);
    if (!skipI18nTitle) {
      let titleKey = 'meta_title';
      let descKey = 'meta_desc';
      if (/^\/about\/videos/i.test(p)) {
        titleKey = 'meta_about_videos_title';
        descKey = 'meta_about_videos_desc';
      } else if (/^\/about\/certificates/i.test(p)) {
        titleKey = 'meta_about_certs_title';
        descKey = 'meta_about_certs_desc';
      } else if (/^\/about\/profile/i.test(p)) {
        titleKey = 'meta_about_title';
        descKey = 'meta_about_desc';
      } else if (/^\/about$/i.test(p)) {
        titleKey = 'meta_about_hub_title';
        descKey = 'meta_about_hub_desc';
      }
      document.title = t(titleKey);
      const desc = document.querySelector('meta[name="description"]');
      if (desc) desc.content = t(descKey);
    }

    try {
      if (!isCrawler()) {
        const url = new URL(window.location.href);
        const destPath = pathForLang(lang, url.pathname);
        const cur = (url.pathname || '/').replace(/\/$/, '') || '/';
        const dest = destPath.replace(/\/$/, '') || '/';
        if (lang === 'ru' || lang === DEFAULT_LANG) url.searchParams.delete('lang');
        else url.searchParams.set('lang', lang);
        if (dest !== cur) {
          window.location.assign(destPath + url.search + url.hash);
          return;
        }
        history.replaceState(null, '', url.pathname + url.search + url.hash);
      }
    } catch (_) { /* file:// */ }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      el.innerHTML = t(el.dataset.i18nHtml);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      el.placeholder = t(el.dataset.i18nPlaceholder);
    });

    document.querySelectorAll('[data-i18n-value]').forEach((el) => {
      el.value = t(el.dataset.i18nValue);
    });

    document.querySelectorAll('select[data-i18n-options] option[data-i18n]').forEach((opt) => {
      opt.textContent = t(opt.dataset.i18n);
    });

    const sel = document.getElementById('lang-select');
    if (sel) sel.value = lang;

    if (typeof Seo !== 'undefined') Seo.onLangChange(lang);

    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));

    // Hydrate/nav may inject [data-i18n] during langchange — apply once more without re-dispatch
    refreshDom();
  }

  function refreshDom() {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      el.innerHTML = t(el.dataset.i18nHtml);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      el.placeholder = t(el.dataset.i18nPlaceholder);
    });
    document.querySelectorAll('[data-i18n-value]').forEach((el) => {
      el.value = t(el.dataset.i18nValue);
    });
    document.querySelectorAll('select[data-i18n-options] option[data-i18n]').forEach((opt) => {
      opt.textContent = t(opt.dataset.i18n);
    });
  }

  function buildSwitcher() {
    const wrap = document.createElement('div');
    wrap.className = 'lang-switcher';
    wrap.innerHTML = `
      <label class="lang-label" for="lang-select">🌐</label>
      <select id="lang-select" aria-label="Language">
        ${LANGUAGES.map((l) => `<option value="${l.code}">${l.flag} ${l.native}</option>`).join('')}
      </select>`;
    const sel = wrap.querySelector('select');
    sel.addEventListener('change', () => apply(sel.value, { manual: true }));
    return wrap;
  }

  function getCurrentLang() { return currentLang; }

  function getCategoryName(id) {
    return t('cat_' + id);
  }

  return {
    init,
    apply,
    start,
    t,
    refreshDom,
    getLang,
    buildSwitcher,
    getCurrentLang,
    getCategoryName,
    detectGeoAndApply,
    matchBrowserLang,
    langFromCountry,
  };
})();
