/**
 * Prerendered blog/{id}.html — hydrate title/body when ?lang= / saved lang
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
    const m = location.pathname.match(/\/blog\/([^/.]+)/);
    return m ? decodeURIComponent(m[1]) : null;
  }

  function blogSectionTitle(lang) {
    if (typeof BLOG_UI_I18N !== 'undefined' && BLOG_UI_I18N[lang]?.sec_blog_title) {
      return BLOG_UI_I18N[lang].sec_blog_title;
    }
    if (lang === 'zh' || lang === 'zh-TW') return lang === 'zh-TW' ? '聊3D列印' : '聊3D打印';
    return '3D Printing Talk';
  }

  function relatedProductHtml(post) {
    if (!post.productId || typeof getProductById !== 'function') return '';
    const prod = getProductById(post.productId);
    if (!prod) return '';
    const prefix = location.pathname.includes('/blog/') ? '../' : '/';
    const href = `${prefix}products/${prod.category}/${prod.id}`;
    const label = (typeof I18n !== 'undefined' && I18n.t)
      ? I18n.t('blog_related_product')
      : 'Related product';
    return `<p class="blog-related-product"><a href="${href}">${label}: ${prod.name} →</a></p>`;
  }

  function blogCoverUrl(post) {
    if (!post.image) return '';
    const raw = post.image.split('?')[0].replace(/^\//, '');
    return `${origin()}/${raw}`;
  }

  function origin() {
    if (typeof window !== 'undefined' && window.location.origin && window.location.origin !== 'null') {
      return window.location.origin.replace(/\/$/, '');
    }
    return 'https://qs3dprinterfilament.com';
  }

  function apply() {
    const id = postIdFromPath();
    if (!id || typeof getBlogPostById !== 'function' || typeof getBlogLocale !== 'function') return;
    const post = getBlogPostById(id);
    if (!post) return;
    const lang = currentLang();
    const loc = getBlogLocale(post, lang);
    if (!loc) return;

    document.documentElement.lang = lang === 'zh-TW' ? 'zh-Hant' : lang.split('-')[0];
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    const h1 = document.querySelector('.blog-article h1');
    const crumb = document.querySelector('.prod-breadcrumb span:last-child');
    const body = document.querySelector('.blog-article-body');
    const img = document.querySelector('.blog-article-hero img');
    const time = document.querySelector('.blog-article-meta time');

    if (h1) h1.textContent = loc.title;
    if (crumb) crumb.textContent = loc.title;
    if (body && Array.isArray(loc.paragraphs)) {
      const html = loc.html || post.locales?.en?.html || '';
      body.innerHTML = loc.paragraphs.map((p) => `<p>${p}</p>`).join('') + html + relatedProductHtml(post);
    }
    if (img) {
      const coverAlt = (post.imageAlt && (post.imageAlt[lang] || post.imageAlt.en || post.imageAlt.zh))
        || (typeof SeoKeywords !== 'undefined' && SeoKeywords.blogImageAlt
          ? SeoKeywords.blogImageAlt(loc.title, post.productId)
          : loc.title);
      img.alt = coverAlt;
      img.title = coverAlt;
      const ogia = document.querySelector('meta[property="og:image:alt"]');
      if (ogia) ogia.setAttribute('content', coverAlt);
    }
    if (time && typeof formatBlogDate === 'function') {
      time.textContent = formatBlogDate(post.date, lang);
    }

    const sectionName = (typeof I18n !== 'undefined' && I18n.t)
      ? I18n.t('sec_blog_title')
      : blogSectionTitle(lang);
    const crumbLink = document.querySelector('.prod-breadcrumb a');
    if (crumbLink) crumbLink.textContent = sectionName;
    const backLink = document.querySelector('.blog-article a[href*="/blog"]');
    if (backLink && typeof I18n !== 'undefined' && I18n.t) {
      backLink.textContent = '← ' + I18n.t('blog_back');
    }

    const pageTitle = `${loc.title} | ${sectionName} | Qianshuo`;
    document.title = pageTitle;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', (loc.excerpt || '').slice(0, 160));
    const ogt = document.querySelector('meta[property="og:title"]');
    if (ogt) ogt.setAttribute('content', pageTitle);
    const ogd = document.querySelector('meta[property="og:description"]');
    if (ogd) ogd.setAttribute('content', (loc.excerpt || '').slice(0, 160));
    const cover = blogCoverUrl(post);
    if (cover) {
      const ogi = document.querySelector('meta[property="og:image"]');
      if (ogi) ogi.setAttribute('content', cover);
      const twi = document.querySelector('meta[name="twitter:image"]');
      if (twi) twi.setAttribute('content', cover);
    }

    renderCta(post, loc);
  }

  function renderCta(post, loc) {
    const cta = document.querySelector('.blog-article-cta');
    if (!cta || typeof InquiryShared === 'undefined') return;

    const prod = post.productId && typeof getProductById === 'function'
      ? getProductById(post.productId)
      : null;
    const prodLink = prod ? `../products/${prod.category}/${prod.id}` : '';
    const desc = (typeof I18n !== 'undefined' && I18n.t)
      ? I18n.t('blog_cta_desc')
      : 'Source factory direct · OEM & bulk B2B';
    const relatedLabel = (typeof I18n !== 'undefined' && I18n.t)
      ? I18n.t('blog_related_product')
      : 'Related product';

    cta.innerHTML = `
      <p class="blog-article-cta-desc">${desc}</p>
      ${prodLink ? `<a href="${prodLink}" class="btn btn-ghost btn-sm">${relatedLabel}</a>` : ''}
      ${InquiryShared.renderMiniForm({
        formId: 'blog-inquiry-form',
        blog: loc.title,
        pageUrl: location.href.split('#')[0],
        prefix: '../',
      })}`;
    InquiryShared.bindAll(cta);
  }

  // I18n.start() → langchange → one apply (avoid DOMContentLoaded + langchange double flash)
  document.addEventListener('langchange', apply);
  if (typeof I18n === 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply);
    else apply();
  }
})();
