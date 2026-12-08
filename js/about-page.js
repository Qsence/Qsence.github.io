/**
 * About pages: gallery carousel, cert lightbox, video modal
 */
(function () {
  'use strict';

  function initGallery() {
    const gallery = document.querySelector('[data-about-gallery]');
    if (!gallery) return;
    const imgs = gallery.querySelectorAll('[data-gallery-slide]');
    const dots = gallery.querySelectorAll('[data-gallery-dot]');
    if (!imgs.length) return;
    let idx = 0;

    function show(i) {
      idx = (i + imgs.length) % imgs.length;
      imgs.forEach((el, n) => {
        el.style.display = n === idx ? 'block' : 'none';
      });
      dots.forEach((el, n) => el.classList.toggle('active', n === idx));
    }

    dots.forEach((dot, n) => {
      dot.addEventListener('click', () => show(n));
    });

    if (imgs.length > 1) {
      setInterval(() => show(idx + 1), 5000);
    }
    show(0);
  }

  function initLightbox() {
    const lb = document.getElementById('about-lightbox');
    if (!lb) return;
    const closeBtn = lb.querySelector('.about-lightbox-close');
    const mediaMount = lb.querySelector('[data-lightbox-media]');

    function close() {
      lb.classList.remove('open');
      mediaMount.innerHTML = '';
      document.body.style.overflow = '';
    }

    function open(type, src, alt) {
      mediaMount.innerHTML = '';
      if (type === 'video') {
        const v = document.createElement('video');
        v.src = src;
        v.controls = true;
        v.autoplay = true;
        mediaMount.appendChild(v);
      } else {
        const img = document.createElement('img');
        img.src = src;
        img.alt = alt || '';
        mediaMount.appendChild(img);
      }
      lb.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    closeBtn?.addEventListener('click', close);
    lb.addEventListener('click', (e) => {
      if (e.target === lb) close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
    });

    document.querySelectorAll('[data-cert-lightbox]').forEach((el) => {
      el.addEventListener('click', () => {
        open('image', el.dataset.certLightbox, el.dataset.certAlt || '');
      });
    });

    document.querySelectorAll('[data-video-lightbox]').forEach((el) => {
      el.addEventListener('click', () => {
        open('video', el.dataset.videoLightbox, '');
      });
    });
  }

  function isHubPath(path) {
    return /(^|\/)about$/.test(path);
  }

  function syncHubSubnav() {
    const hash = location.hash || '#about-profile';
    document.querySelectorAll('.about-subnav a').forEach((a) => {
      const href = a.getAttribute('href') || '';
      a.classList.toggle('active', href === hash || href.endsWith(hash));
    });
  }

  function initSubnav() {
    const path = location.pathname.replace(/\/$/, '') || '/about';
    if (isHubPath(path)) {
      syncHubSubnav();
      window.addEventListener('hashchange', syncHubSubnav);
      return;
    }
    document.querySelectorAll('.about-subnav a').forEach((a) => {
      const href = (a.getAttribute('href') || '').replace(/\/$/, '');
      const normalized = path.endsWith('/about') ? '/about' : path;
      const newsMatch = href === '/about/news' && normalized.startsWith('/about/news');
      if (newsMatch || normalized === href) {
        a.classList.add('active');
      }
    });
  }

  function init() {
    initGallery();
    initLightbox();
    initSubnav();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
