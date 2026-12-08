/**
 * 共享导航：产品 + About 下拉菜单 + 移动端菜单
 */
(function () {
  'use strict';

  const MOBILE_MQ = window.matchMedia('(max-width: 900px)');

  const ABOUT_LINKS = [
    { href: '/about/profile', key: 'nav_about_profile', icon: '🏢', color: '#6366f1', fallback: 'Profile' },
    { href: '/about/certificates', key: 'nav_about_certs', icon: '📜', color: '#059669', fallback: 'Certificates' },
    { href: '/about/news', key: 'nav_about_news', icon: '📰', color: '#d97706', fallback: 'Company News' },
    { href: '/about/videos', key: 'nav_about_videos', icon: '🎬', color: '#0891b2', fallback: 'Video Center' },
  ];

  function ruPrefix() {
    const p = window.location.pathname || '';
    return (p === '/ru' || p.startsWith('/ru/')) ? '/ru' : '';
  }

  function t(key, fallback) {
    if (typeof I18n !== 'undefined' && I18n.t) {
      const v = I18n.t(key);
      if (v && v !== key) return v;
    }
    return fallback || key;
  }

  function buildProductDropdown() {
    if (typeof PRODUCT_CATEGORIES === 'undefined') return '';

    return PRODUCT_CATEGORIES.map((cat) => {
      const meta = (typeof CATEGORY_META !== 'undefined' && CATEGORY_META[cat.id]) || {};
      const name = typeof I18n !== 'undefined' && I18n.getCategoryName
        ? I18n.getCategoryName(cat.id)
        : cat.name;
      const href = `${ruPrefix()}/products/${cat.id}`;
      return `<a href="${href}">
        <span class="dd-icon" style="background:${meta.color || '#6366f1'}22;color:${meta.color || '#6366f1'}">${cat.icon}</span>
        ${name}
      </a>`;
    }).join('');
  }

  function buildAboutDropdown() {
    return ABOUT_LINKS.map((item) => {
      const label = t(item.key, item.fallback || item.key);
      return `<a href="${ruPrefix()}${item.href}">
        <span class="dd-icon" style="background:${item.color}22;color:${item.color}">${item.icon}</span>
        ${label}
      </a>`;
    }).join('');
  }

  function injectDropdown() {
    const mount = document.getElementById('nav-products-dropdown');
    if (mount) mount.innerHTML = buildProductDropdown();
    const aboutMount = document.getElementById('nav-about-dropdown');
    if (aboutMount) aboutMount.innerHTML = buildAboutDropdown();
  }

  function injectHomeNav() {
    const nav = document.getElementById('main-nav');
    if (!nav || nav.querySelector('.nav-home-link')) return;

    const home = document.createElement('a');
    home.href = ruPrefix() || '/';
    home.className = 'nav-home-link';
    home.setAttribute('data-i18n', 'nav_home');
    home.textContent = t('nav_home', 'Home');
    nav.insertBefore(home, nav.firstChild);
  }

  function injectAboutNav() {
    const nav = document.getElementById('main-nav');
    if (!nav || nav.querySelector('#nav-about-wrap')) return;

    const productsWrap = nav.querySelector('.nav-item-dropdown');
    if (!productsWrap) return;

    const wrap = document.createElement('div');
    wrap.className = 'nav-item-dropdown';
    wrap.id = 'nav-about-wrap';
    wrap.innerHTML = `<a href="${ruPrefix()}/about/" class="nav-about-trigger" data-i18n="nav_about">${t('nav_about', 'About')}</a><div class="nav-dropdown" id="nav-about-dropdown"></div>`;
    nav.insertBefore(wrap, productsWrap);
    injectDropdown();
    initAboutDropdownToggle();
  }

  function initMobileNav() {
    const navToggle = document.getElementById('nav-toggle');
    const mainNav = document.getElementById('main-nav');
    if (!navToggle || !mainNav) return;

    navToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      mainNav.classList.toggle('open');
    });

    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', (e) => {
        if (link.classList.contains('nav-products-trigger') && MOBILE_MQ.matches) {
          return;
        }
        mainNav.classList.remove('open');
        document.querySelectorAll('.nav-item-dropdown').forEach((el) => el.classList.remove('open'));
      });
    });

    document.addEventListener('click', (e) => {
      if (!mainNav.classList.contains('open')) return;
      if (mainNav.contains(e.target) || navToggle.contains(e.target)) return;
      mainNav.classList.remove('open');
      document.querySelectorAll('.nav-item-dropdown').forEach((el) => el.classList.remove('open'));
    });
  }

  function bindDropdownToggle(wrap, triggerSelector, opts) {
    const trigger = wrap?.querySelector(triggerSelector);
    if (!wrap || !trigger) return;
    const mobileNavigate = opts && opts.mobileNavigate;

    trigger.setAttribute('aria-haspopup', 'true');
    trigger.setAttribute('aria-expanded', 'false');

    trigger.addEventListener('click', (e) => {
      if (!MOBILE_MQ.matches) return;
      if (mobileNavigate) return;
      e.preventDefault();
      e.stopPropagation();
      document.querySelectorAll('.nav-item-dropdown').forEach((el) => {
        if (el !== wrap) el.classList.remove('open');
      });
      const opening = !wrap.classList.contains('open');
      wrap.classList.toggle('open', opening);
      trigger.setAttribute('aria-expanded', opening ? 'true' : 'false');
    });

    wrap.addEventListener('mouseenter', () => {
      if (MOBILE_MQ.matches) return;
      wrap.classList.add('open');
    });

    wrap.addEventListener('mouseleave', () => {
      if (MOBILE_MQ.matches) return;
      wrap.classList.remove('open');
    });
  }

  function initDropdownToggle() {
    document.querySelectorAll('.nav-item-dropdown').forEach((wrap) => {
      if (wrap.dataset.ddBound === '1') return;
      if (wrap.querySelector('.nav-products-trigger')) {
        wrap.dataset.ddBound = '1';
        bindDropdownToggle(wrap, '.nav-products-trigger');
      } else if (wrap.id === 'nav-about-wrap' || wrap.querySelector('.nav-about-trigger')) {
        wrap.dataset.ddBound = '1';
        bindDropdownToggle(wrap, '.nav-about-trigger', { mobileNavigate: true });
      }
    });
  }

  function initAboutDropdownToggle() {
    const wrap = document.getElementById('nav-about-wrap');
    if (!wrap || wrap.dataset.ddBound === '1') return;
    wrap.dataset.ddBound = '1';
    bindDropdownToggle(wrap, '.nav-about-trigger', { mobileNavigate: true });
  }

  MOBILE_MQ.addEventListener('change', () => {
    document.querySelectorAll('.nav-item-dropdown').forEach((wrap) => {
      wrap.classList.remove('open');
      wrap.querySelector('a')?.setAttribute('aria-expanded', 'false');
    });
  });

  function init() {
    injectHomeNav();
    injectAboutNav();
    injectDropdown();
    initDropdownToggle();
    initAboutDropdownToggle();
    initMobileNav();
  }

  document.addEventListener('langchange', injectDropdown);
  window.addEventListener('load', injectDropdown);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
