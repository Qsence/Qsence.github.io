/**
 * 右下角联系图标 · 竖排 WhatsApp / WeChat / LINE / Zalo / TikTok / Facebook / YouTube
 */
(function () {
  'use strict';

  const onRu = typeof location !== 'undefined'
    && (location.pathname === '/ru' || location.pathname.startsWith('/ru/'));
  const WA_CATALOG = 'https://qs3dprinterfilament.com/?utm_source=whatsapp&utm_medium=social&utm_campaign=site_float';
  const WA_TEXT = onRu
    ? 'Здравствуйте, Evans. Пишу с qs3dprinterfilament.com. Нужна цена на пластик для 3D-принтера оптом (PLA / PETG / OEM), FOB Фошань.'
    : ('Hi Evans, I am on qs3dprinterfilament.com and want a filament wholesale / OEM quote. Catalog: ' + WA_CATALOG);
  const WA_URL = 'https://wa.me/85253070568?text=' + encodeURIComponent(WA_TEXT);
  const WA_CN_URL = 'https://wa.me/8613392296489?text=' + encodeURIComponent(WA_TEXT);
  const TIKTOK_URL = 'https://www.tiktok.com/@qs3dprinterfilament';
  const FACEBOOK_URL = 'https://www.facebook.com/QS3DPrinterFilament/';
  const YT_URL = 'https://www.youtube.com/channel/UCiV5rI9BeeAkna5ixesog5A';
  const qr = typeof CONTACT_QR !== 'undefined' ? CONTACT_QR : null;
  const qrVer = typeof CONTACT_QR_VERSION !== 'undefined' ? CONTACT_QR_VERSION : '20260724fb3';
  const asset = (file) => `/assets/contact/${file}?v=${qrVer}`;
  const WA_QR = qr?.whatsapp?.src || asset('whatsapp-qr.png');
  const WECHAT_QR = qr?.wechat?.src || asset('wechat-qr.png');
  const LINE_QR = qr?.line?.src || asset('line-qr.png');
  const ZALO_QR = qr?.zalo?.src || asset('zalo-qr.png');
  const TIKTOK_QR = qr?.tiktok?.src || asset('tiktok-qr.png');
  const ZALO_ICON = asset('zalo-icon.png');

  const ICONS = {
    whatsapp: `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>`,
    wechat: `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .165.13.295.295.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178A1.17 1.17 0 0 1 4.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178 1.17 1.17 0 0 1-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.086 6.877 4.086.577 0 1.147-.074 1.694-.213a.732.732 0 0 1 .6.082l1.584.926a.272.272 0 0 0 .14.047c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 0 1-.023-.156.49.49 0 0 1 .201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.837-6.656-6.088V8.89c-.135-.01-.27-.027-.407-.032zm-2.53 3.274c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.97-.982zm4.844 0c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.969-.982z"/></svg>`,
    line: `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.349 0 .63.285.63.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.281.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"/></svg>`,
    zalo: `<img src="${ZALO_ICON}" alt="" width="35" height="35" decoding="async" />`,
    tiktok: `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.16 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.77a8.18 8.18 0 0 0 4.76 1.52V6.84a4.85 4.85 0 0 1-1.01-.15z"/></svg>`,
    facebook: `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`,
    youtube: `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>`,
  };

  function qrBlock(src, tip, qrClass, channel) {
    const alt = typeof SeoKeywords !== 'undefined' && SeoKeywords.contactQrAlt
      ? SeoKeywords.contactQrAlt(channel || tip)
      : `${channel || 'Contact'} QR — Qianshuo 3D printer filament OEM`;
    const esc = String(alt).replace(/"/g, '&quot;');
    return `
      <div class="contact-float-qr${qrClass ? ` ${qrClass}` : ''}" role="tooltip" aria-hidden="true">
        <img src="${src}" alt="${esc}" title="${esc}" loading="lazy" />
        <span class="contact-float-qr-tip">${tip}</span>
      </div>`;
  }

  function ytTipText() {
    if (typeof I18n !== 'undefined' && typeof I18n.t === 'function') {
      const t = I18n.t('contact_float_yt_tip');
      if (t && t !== 'contact_float_yt_tip') return t;
    }
    return 'Click to open';
  }

  function tipBlock(tip) {
    return `
      <div class="contact-float-tip" role="tooltip" aria-hidden="true">
        <span class="contact-float-tip-text" data-i18n="contact_float_yt_tip">${tip}</span>
      </div>`;
  }

  function iconItem({ href, external, icon, cls, label, text, qrSrc, qrTip, hoverTip, itemClass, qrClass }) {
    const target = external ? ' target="_blank" rel="noopener noreferrer"' : '';
    const tag = href ? 'a' : 'span';
    const hrefAttr = href ? ` href="${href}"` : '';
    const titleAttr = hoverTip ? ` title="${hoverTip}"` : '';
    const labelHtml = text ? `<span class="contact-float-label">${text}</span>` : '';
    return `
      <div class="contact-float-item${itemClass ? ` ${itemClass}` : ''}">
        <${tag}${hrefAttr} class="contact-float-icon ${cls}" aria-label="${label}"${target}${titleAttr}>
          ${icon}${labelHtml}
        </${tag}>
        ${qrSrc ? qrBlock(qrSrc, qrTip, qrClass, label) : ''}
        ${!qrSrc && hoverTip ? tipBlock(hoverTip) : ''}
      </div>`;
  }

  function syncLinkOnlyTips() {
    const tip = ytTipText();
    document.querySelectorAll('.contact-float-icon-youtube, .contact-float-icon-facebook').forEach((link) => {
      const channel = link.classList.contains('contact-float-icon-youtube') ? 'YouTube' : 'Facebook';
      link.setAttribute('title', tip);
      link.setAttribute('aria-label', `${channel} — ${tip}`);
    });
    document.querySelectorAll('.contact-float-tip-text[data-i18n="contact_float_yt_tip"]').forEach((span) => {
      span.textContent = tip;
    });
  }

  function mount() {
    if (document.getElementById('contact-float')) return;

    const tip = ytTipText();
    const el = document.createElement('aside');
    el.id = 'contact-float';
    el.className = 'contact-float';
    el.setAttribute('aria-label', 'WhatsApp, WeChat, LINE, Zalo, TikTok, Facebook, YouTube');

    el.innerHTML = [
      iconItem({
        href: null,
        icon: ICONS.wechat,
        cls: 'contact-float-icon-wechat',
        label: 'WeChat',
        qrSrc: WECHAT_QR,
        qrTip: 'Scan WeChat QR',
      }),
      iconItem({
        href: null,
        icon: ICONS.line,
        cls: 'contact-float-icon-line',
        label: 'LINE',
        qrSrc: LINE_QR,
        qrTip: 'Scan LINE QR',
      }),
      iconItem({
        href: null,
        icon: ICONS.zalo,
        cls: 'contact-float-icon-zalo',
        label: 'Zalo',
        qrSrc: ZALO_QR,
        qrTip: 'Scan Zalo QR',
      }),
      iconItem({
        href: TIKTOK_URL,
        external: true,
        icon: ICONS.tiktok,
        cls: 'contact-float-icon-tiktok',
        label: 'TikTok',
        qrSrc: TIKTOK_QR,
        qrTip: 'Scan TikTok QR',
        qrClass: 'contact-float-qr-wide',
      }),
      iconItem({
        href: FACEBOOK_URL,
        external: true,
        icon: ICONS.facebook,
        cls: 'contact-float-icon-facebook',
        label: 'Facebook',
        hoverTip: tip,
      }),
      iconItem({
        href: YT_URL,
        external: true,
        icon: ICONS.youtube,
        cls: 'contact-float-icon-youtube',
        label: 'YouTube',
        hoverTip: tip,
      }),
      iconItem({
        href: WA_CN_URL,
        external: true,
        icon: ICONS.whatsapp,
        cls: 'contact-float-icon-wa',
        label: 'WhatsApp +86 133 9229 6489',
        hoverTip: '+86 133 9229 6489',
      }),
      iconItem({
        href: WA_URL,
        external: true,
        icon: ICONS.whatsapp,
        cls: 'contact-float-icon-wa contact-float-wa-pill',
        label: 'WhatsApp +852 5307 0568',
        text: 'WhatsApp',
        qrSrc: WA_QR,
        qrTip: '+852 5307 0568',
        itemClass: 'contact-float-item-bottom',
      }),
    ].join('');

    document.body.appendChild(el);
    syncLinkOnlyTips();
  }

  document.addEventListener('langchange', syncLinkOnlyTips);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
