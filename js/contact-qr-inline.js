/**
 * 首页联系区 · 三个二维码
 */
(function () {
  'use strict';

  function label(key, fallback) {
    return typeof I18n !== 'undefined' ? I18n.t(key) : fallback;
  }

  function renderContactQrGrid() {
    const grid = document.getElementById('contact-qr-grid');
    if (!grid || typeof CONTACT_QR === 'undefined') return;

    grid.innerHTML = Object.entries(CONTACT_QR).map(([id, item]) => {
      const alt = typeof SeoKeywords !== 'undefined' && SeoKeywords.contactQrAlt
        ? SeoKeywords.contactQrAlt(item.defaultLabel || id)
        : `${item.defaultLabel || id} QR — Qianshuo 3D printer filament OEM`;
      const esc = String(alt).replace(/"/g, '&quot;');
      return `
      <figure class="contact-qr-item contact-qr-item-${id}">
        <div class="contact-qr-img-wrap">
          <img src="${item.src}" alt="${esc}" title="${esc}" width="160" height="160" loading="lazy" />
        </div>
        <figcaption data-i18n="${item.labelKey}">${label(item.labelKey, item.defaultLabel)}</figcaption>
      </figure>`;
    }).join('');
  }

  document.addEventListener('langchange', renderContactQrGrid);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderContactQrGrid);
  } else {
    renderContactQrGrid();
  }
})();
