/**
 * 聊3D打印 · 列表与详情
 * blog.html                 文章列表第 1 页
 * blog.html#/page/2         分页（列表仍用 hash）
 * blog/{id}.html            文章详情（可抓取真实路径）
 * 旧链接 blog.html#/{id} → 自动跳转 blog/{id}.html
 */
(function () {
  'use strict';

  const PAGE_SIZE = 9;
  const app = document.getElementById('blog-app');
  if (!app) return;

  function t(key, fallback) {
    return (typeof I18n !== 'undefined' && I18n.t(key) !== key) ? I18n.t(key) : fallback;
  }

  function lang() {
    return (typeof I18n !== 'undefined') ? I18n.getCurrentLang() : 'en';
  }

  function isRuPath() {
    const p = location.pathname || '';
    return p === '/ru' || p.startsWith('/ru/');
  }

  function ruPrefix() {
    return isRuPath() ? '/ru' : '';
  }

  /** Root-absolute asset URL — relative assets/ breaks under /ru/... */
  function assetUrl(src) {
    if (!src) return '';
    if (/^https?:\/\//i.test(src) || src.startsWith('data:')) return src;
    return `/${String(src).replace(/^\//, '')}`;
  }

  /** 旧 hash 文章链接 → 真实路径（Google/Bing 可收录） */
  function migrateLegacyHash() {
    const hash = location.hash.replace(/^#\/?/, '') || '';
    const parts = hash.split('/').filter(Boolean);
    if (!parts.length || parts[0] === 'page') return false;
    const id = parts[0];
    if (typeof getBlogPostById === 'function' && !getBlogPostById(id)) return false;
    const q = location.search || '';
    location.replace(`${ruPrefix()}/blog/${id}${q}`);
    return true;
  }

  function parseRoute() {
    const parts = (location.hash.replace(/^#\/?/, '') || '')
      .split('/')
      .filter(Boolean);

    if (!parts.length) return { view: 'hub', page: 1 };

    if (parts[0] === 'page') {
      const page = Math.max(1, parseInt(parts[1], 10) || 1);
      return { view: 'hub', page };
    }

    return { view: 'article', id: parts[0] };
  }

  function link(id) {
    const pre = ruPrefix();
    return id ? `${pre}/blog/${id}` : `${pre}/blog`;
  }

  function hubLink(page) {
    const p = Math.max(1, page || 1);
    const base = `${ruPrefix()}/blog`;
    return p <= 1 ? base : `${base}#/page/${p}`;
  }

  function relatedProductLink(productId) {
    if (!productId || typeof getProductById !== 'function') return '';
    const p = getProductById(productId);
    if (!p) return '';
    return `${ruPrefix()}/products/${p.category}/${p.id}`;
  }

  function renderPagination(page, totalPages) {
    if (totalPages <= 1) return '';

    const prevDisabled = page <= 1;
    const nextDisabled = page >= totalPages;
    const prevLabel = t('blog_prev', 'Previous');
    const nextLabel = t('blog_next', 'Next');
    const statusTpl = t('blog_page_of', 'Page {n} of {m}');
    const status = statusTpl.replace('{n}', String(page)).replace('{m}', String(totalPages));

    const nums = [];
    for (let i = 1; i <= totalPages; i++) {
      const active = i === page ? ' is-active' : '';
      const aria = i === page ? ' aria-current="page"' : '';
      nums.push(
        `<a href="${hubLink(i)}" class="blog-page-num${active}"${aria}>${i}</a>`
      );
    }

    return `
      <nav class="blog-pagination" aria-label="Blog pagination">
        ${prevDisabled
          ? `<span class="blog-page-btn is-disabled" aria-disabled="true">${prevLabel}</span>`
          : `<a href="${hubLink(page - 1)}" class="blog-page-btn">${prevLabel}</a>`}
        <div class="blog-page-nums">${nums.join('')}</div>
        <span class="blog-page-status">${status}</span>
        ${nextDisabled
          ? `<span class="blog-page-btn is-disabled" aria-disabled="true">${nextLabel}</span>`
          : `<a href="${hubLink(page + 1)}" class="blog-page-btn">${nextLabel}</a>`}
      </nav>`;
  }

  function renderHub(page) {
    const posts = getBlogPostsSorted();
    const totalPages = Math.max(1, Math.ceil(posts.length / PAGE_SIZE));
    const safePage = Math.min(Math.max(1, page || 1), totalPages);

    if (safePage !== page) {
      history.replaceState(null, '', hubLink(safePage));
    }

    document.body.dataset.seoPage = 'blog-hub';
    delete document.body.dataset.seoArticle;

    if (typeof Seo !== 'undefined' && Seo.updateBlogHub) Seo.updateBlogHub(lang());

    const start = (safePage - 1) * PAGE_SIZE;
    const slice = posts.slice(start, start + PAGE_SIZE);

    app.innerHTML = `
      <div class="blog-hub-head">
        <p>${t('sec_blog_desc', '')}</p>
      </div>
      <div class="blog-grid">
        ${slice.map((post) => {
          const loc = getBlogLocale(post, lang());
          if (!loc) return '';
          const imgAlt = typeof SeoKeywords !== 'undefined' && SeoKeywords.blogImageAlt
            ? SeoKeywords.blogImageAlt(loc.title, post.productId)
            : (loc.title || '3D printing filament');
          const imgEsc = String(imgAlt).replace(/"/g, '&quot;');
          return `
            <a href="${link(post.id)}" class="blog-card">
              <div class="blog-card-img">
                <img src="${assetUrl(post.image)}" alt="${imgEsc}" title="${imgEsc}" width="1280" height="853" loading="lazy" decoding="async" />
              </div>
              <div class="blog-card-body">
                <time class="blog-card-date" datetime="${post.date}">${formatBlogDate(post.date, lang())}</time>
                <h2 class="blog-card-title">${loc.title}</h2>
                <p class="blog-card-excerpt">${loc.excerpt}</p>
                <span class="blog-card-more">${t('blog_read_more', 'Read more')} →</span>
              </div>
            </a>`;
        }).join('')}
      </div>
      ${renderPagination(safePage, totalPages)}`;
  }

  function renderArticle(id) {
    const post = getBlogPostById(id);
    if (!post) { renderHub(1); return; }
    const loc = getBlogLocale(post, lang());
    if (!loc) { renderHub(1); return; }

    document.body.dataset.seoPage = 'blog-article';
    document.body.dataset.seoArticle = id;

    if (typeof Seo !== 'undefined' && Seo.updateBlogArticle) {
      Seo.updateBlogArticle(post, lang());
    }

    const prodLink = relatedProductLink(post.productId);
    const prod = post.productId && typeof getProductById === 'function' ? getProductById(post.productId) : null;
    const heroAlt = typeof SeoKeywords !== 'undefined' && SeoKeywords.blogImageAlt
      ? SeoKeywords.blogImageAlt(loc.title, post.productId)
      : loc.title;
    const heroEsc = String(heroAlt).replace(/"/g, '&quot;');

    app.innerHTML = `
      <nav class="prod-breadcrumb">
        <a href="${hubLink(1)}">${t('sec_blog_title', 'Blog')}</a>
        <span class="sep">/</span>
        <span>${loc.title}</span>
      </nav>
      <article class="blog-article">
        <div class="blog-article-meta">
          <time datetime="${post.date}">${formatBlogDate(post.date, lang())}</time>
          ${prod ? `<span>${t('blog_related_product', 'Related')}: ${prod.name}</span>` : ''}
        </div>
        <h1>${loc.title}</h1>
        <div class="blog-article-hero">
          <img src="${assetUrl(post.image)}" alt="${heroEsc}" title="${heroEsc}" width="1280" height="853" loading="eager" decoding="async" fetchpriority="high" />
        </div>
        <div class="blog-article-body">
          ${(loc.paragraphs || []).map((p) => `<p>${p}</p>`).join('')}
          ${loc.html || ''}
        </div>
        <div class="blog-article-cta"></div>
        <p style="margin-top:32px">
          <a href="${hubLink(1)}" class="blog-card-more">← ${t('blog_back', 'Back to articles')}</a>
        </p>
      </article>`;

    const cta = app.querySelector('.blog-article-cta');
    if (cta && typeof InquiryShared !== 'undefined') {
      cta.innerHTML = `
        <p class="blog-article-cta-desc">${t('blog_cta_desc', 'Source factory direct · OEM & bulk B2B')}</p>
        ${prodLink ? `<a href="${prodLink}" class="btn btn-ghost btn-sm">${t('blog_related_product', 'Related product')}</a>` : ''}
        ${InquiryShared.renderMiniForm({
          formId: 'blog-inquiry-form',
          blog: loc.title,
          pageUrl: location.origin + link(post.id),
          prefix: '',
        })}`;
      InquiryShared.bindAll(cta);
    }
  }

  function render() {
    if (migrateLegacyHash()) return;
    const route = parseRoute();
    window.scrollTo(0, 0);
    if (route.view === 'article') {
      // 仍可能短暂命中 hash；优先跳转真实页
      location.replace(link(route.id) + (location.search || ''));
      return;
    }
    renderHub(route.page);
  }

  window.addEventListener('hashchange', render);
  document.addEventListener('langchange', render);
  window.addEventListener('load', render);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', render);
  } else {
    render();
  }
})();
