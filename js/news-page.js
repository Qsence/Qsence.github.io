/**
 * 企业动态 · 列表
 * about/news/index.html     列表
 * about/news/{id}.html      详情（静态页 + news-article-hydrate.js）
 */
(function () {
  'use strict';

  const PAGE_SIZE = 9;
  const app = document.getElementById('news-app');
  if (!app) return;

  function t(key, fallback) {
    return (typeof I18n !== 'undefined' && I18n.t(key) !== key) ? I18n.t(key) : fallback;
  }

  function lang() {
    return (typeof I18n !== 'undefined') ? I18n.getCurrentLang() : 'en';
  }

  function link(id) {
    return id ? `/about/news/${id}` : '/about/news';
  }

  function hubLink(page) {
    const p = Math.max(1, page || 1);
    return p <= 1 ? '/about/news' : `/about/news#/page/${p}`;
  }

  function parseRoute() {
    const parts = (location.hash.replace(/^#\/?/, '') || '').split('/').filter(Boolean);
    if (parts[0] === 'page') {
      return { page: Math.max(1, parseInt(parts[1], 10) || 1) };
    }
    return { page: 1 };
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
      nums.push(`<a href="${hubLink(i)}" class="blog-page-num${active}"${aria}>${i}</a>`);
    }
    return `
      <nav class="blog-pagination" aria-label="News pagination">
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
    const posts = typeof getNewsPostsSorted === 'function' ? getNewsPostsSorted() : [];
    const totalPages = Math.max(1, Math.ceil(posts.length / PAGE_SIZE));
    const safePage = Math.min(Math.max(1, page || 1), totalPages);
    const onHub = !!document.querySelector('main.about-hub-page');
    if (safePage !== page && !onHub) history.replaceState(null, '', hubLink(safePage));

    const start = (safePage - 1) * PAGE_SIZE;
    const slice = posts.slice(start, start + PAGE_SIZE);
    const title = t('news_title', 'Company News');
    if (!onHub) {
      document.title = `${title} | Qianshuo`;
    }
    const cardHeading = onHub ? 'h3' : 'h2';

    app.innerHTML = `
      <div class="blog-grid">
        ${slice.map((post) => {
          const loc = getNewsLocale(post, lang());
          if (!loc) return '';
          const imgAlt = (post.imageAlt && (post.imageAlt[lang()] || post.imageAlt.en || post.imageAlt.zh)) || loc.title;
          const imgEsc = String(imgAlt).replace(/"/g, '&quot;');
          const src = post.image.startsWith('/') || post.image.startsWith('http') ? post.image : `/${post.image}`;
          return `
            <a href="${link(post.id)}" class="blog-card">
              <div class="blog-card-img">
                <img src="${src}" alt="${imgEsc}" title="${imgEsc}" width="1280" height="720" loading="lazy" decoding="async" />
              </div>
              <div class="blog-card-body">
                <time class="blog-card-date" datetime="${post.date}">${formatNewsDate(post.date, lang())}</time>
                <${cardHeading} class="blog-card-title">${loc.title}</${cardHeading}>
                <p class="blog-card-excerpt">${loc.excerpt}</p>
                <span class="blog-card-more">${t('news_read_more', 'Read more')} →</span>
              </div>
            </a>`;
        }).join('')}
      </div>
      ${renderPagination(safePage, totalPages)}`;
  }

  function render() {
    renderHub(parseRoute().page);
  }

  window.addEventListener('hashchange', () => {
    if (document.querySelector('main.about-hub-page') && !/^#\/page\//.test(location.hash || '')) return;
    render();
  });
  document.addEventListener('langchange', render);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', render);
  } else {
    render();
  }
})();
