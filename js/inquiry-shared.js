/**
 * 全站询盘 · 迷你表单 / WhatsApp / 目录下载 / 首页预填
 */
const InquiryShared = (function () {
  'use strict';

  const ENDPOINT = '/api/contact';
  const CATALOG_HREF = '/assets/catalog/QSENCE-3D-Filament-Color-CARD-2026.pdf?v=20261103seo';

  function t(key, fb) {
    return (typeof I18n !== 'undefined' && I18n.t(key) !== fb) ? I18n.t(key) : fb;
  }

  function esc(s) {
    return String(s ?? '').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  }

  function defaultMessage(ctx) {
    if (ctx.product) {
      const tpl = t('inquiry_default_product', "I'm interested in {product} (wholesale/OEM). Please send price list and sample options.");
      return tpl.replace(/\{product\}/g, ctx.product);
    }
    if (ctx.blog) {
      const tpl = t('inquiry_default_blog', 'Inquiry from blog article: {blog}. Please send filament price list and OEM options.');
      return tpl.replace(/\{blog\}/g, ctx.blog);
    }
    return '';
  }

  function contactHref(ctx) {
    const q = new URLSearchParams();
    if (ctx.product) q.set('product', ctx.product);
    if (ctx.blog) q.set('blog', ctx.blog);
    const qs = q.toString();
    const onRu = typeof location !== 'undefined'
      && (location.pathname === '/ru' || location.pathname.startsWith('/ru/'));
    if (onRu) return `/ru/contact${qs ? `?${qs}` : ''}`;
    return `/${qs ? `?${qs}` : ''}#contact`;
  }

  function catalogLink(prefix) {
    const p = prefix || '/';
    const href = p === '/' ? CATALOG_HREF : `${p}${CATALOG_HREF.replace(/^\//, '')}`;
    return `<a class="inquiry-catalog-link" href="${href}" download="QSENCE-3D-Filament-Color-CARD-2026.pdf" rel="noopener">
      <span>${t('catalog_dl_btn', 'Download')}</span> · ${t('catalog_dl_title', 'Filament Catalog')}
    </a>`;
  }

  function ctaButtons(ctx) {
    const label = ctx.product || ctx.blog || '3D printer filament';
    const pageUrl = ctx.pageUrl || (typeof location !== 'undefined' ? location.href.split('#')[0] : '');
    const wa = typeof productWhatsAppUrl === 'function'
      ? productWhatsAppUrl(label, pageUrl)
      : `https://wa.me/85253070568?text=${encodeURIComponent(defaultMessage({ product: label }) || `Hi, I'm interested in ${label}`)}`;
    return `
      <div class="inquiry-cta-row">
        <a href="${wa}" class="btn btn-whatsapp btn-sm" target="_blank" rel="noopener noreferrer">${t('prod_whatsapp_inquire', 'WhatsApp Quote')}</a>
        ${catalogLink(ctx.prefix)}
      </div>`;
  }

  function renderMiniForm(ctx) {
    const formId = ctx.formId || 'inquiry-mini-form';
    const statusId = ctx.statusId || `${formId}-status`;
    const msg = esc(defaultMessage(ctx));
    const subject = ctx.product || ctx.blog || '';
    return `
      <section class="inquiry-mini" aria-labelledby="${formId}-title">
        <p class="prod-section-title" id="${formId}-title">${t('inquiry_quick_title', 'Quick Inquiry')}</p>
        ${ctaButtons(ctx)}
        <form class="inquiry-mini-form contact-form" id="${formId}" data-inquiry-subject="${esc(subject)}">
          <div class="form-row">
            <label><span>${t('form_name', 'Name')}</span><input type="text" name="name" required /></label>
            <label><span>${t('form_email', 'Email')}</span><input type="email" name="email" required /></label>
          </div>
          <label><span>${t('form_company', 'Company')}</span><input type="text" name="company" /></label>
          <input type="hidden" name="material" value="${esc(subject || '3D filament')}" />
          <label><span>${t('form_message', 'Message')}</span><textarea name="message" rows="3">${msg}</textarea></label>
          <input type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true" class="inquiry-honey" />
          <button type="submit" class="btn btn-primary btn-full">${t('form_submit', 'Send')}</button>
          <p class="form-status" id="${statusId}" hidden></p>
        </form>
      </section>`;
  }

  function setStatus(el, type, message) {
    if (!el) return;
    el.hidden = false;
    el.className = `form-status form-status-${type}`;
    el.textContent = message;
  }

  function bindForm(form) {
    if (!form || form.dataset.inquiryBound) return;
    form.dataset.inquiryBound = '1';
    const statusEl = document.getElementById(`${form.id}-status`)
      || document.getElementById('form-status')
      || form.querySelector('.form-status');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const fd = new FormData(form);
      const name = String(fd.get('name') || '').trim();
      const company = String(fd.get('company') || '').trim();
      const email = String(fd.get('email') || '').trim();
      const material = String(fd.get('material') || form.dataset.inquirySubject || '').trim();
      const message = String(fd.get('message') || '').trim();
      const honey = String(fd.get('_honey') || '').trim();

      if (btn) {
        btn.disabled = true;
        btn.dataset.prevLabel = btn.textContent;
        btn.textContent = t('form_sending', 'Sending…');
      }
      if (statusEl) statusEl.hidden = true;

      const subject = `${t('mail_subject', '[Qianshuo Inquiry]')} ${material || '3D'} - ${company || name}`;
      const textBody = [
        `${t('form_name', 'Name')}: ${name}`,
        `${t('form_company', 'Company')}: ${company}`,
        `${t('form_email', 'Email')}: ${email}`,
        `${t('form_material', 'Material')}: ${material}`,
        '',
        message,
        '',
        `--- ${t('mail_from', 'From website')}`,
        typeof location !== 'undefined' ? location.href : 'qs3dprinterfilament.com',
      ].join('\n');

      try {
        const res = await fetch(ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name, email, company, material, message, subject, textBody, _honey: honey }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || data.success === false) throw new Error(data.error || 'send failed');
        form.reset();
        const ta = form.querySelector('textarea[name="message"]');
        if (ta && form.dataset.inquirySubject) {
          ta.value = defaultMessage({ product: form.dataset.inquirySubject, blog: form.dataset.inquirySubject });
        }
        setStatus(statusEl, 'success', t('form_success', 'Thank you! Your inquiry has been sent.'));
        if (typeof SiteAnalytics !== 'undefined') {
          SiteAnalytics.event('generate_lead', { method: 'form', subject: material || '3D filament' });
        } else if (typeof window.gtag === 'function' && typeof SITE_GA4_ID !== 'undefined' && SITE_GA4_ID) {
          window.gtag('event', 'generate_lead', { method: 'form', subject: material || '3D filament', send_to: SITE_GA4_ID });
        }
      } catch (_) {
        setStatus(statusEl, 'error', t('form_error', 'Failed to send. Please email evans@qs3dprinterfilament.com or use WhatsApp.'));
      } finally {
        if (btn) {
          btn.disabled = false;
          btn.textContent = btn.dataset.prevLabel || t('form_submit', 'Send');
        }
      }
    });
  }

  function quoteMessage() {
    const path = typeof location !== 'undefined' ? location.pathname : '';
    const onRu = path === '/ru' || path.startsWith('/ru/');
    if (onRu) {
      return 'Здравствуйте, Evans. Пишу с qs3dprinterfilament.com. Нужна цена на пластик оптом (PLA / PETG / OEM), FOB Фошань.';
    }
    const lang = (typeof I18n !== 'undefined' && I18n.getCurrentLang) ? I18n.getCurrentLang() : 'en';
    if (lang === 'es') return 'Hola Evans, escribo desde qs3dprinterfilament.com. Quiero un precio mayorista / OEM de filamento. FOB Foshan.';
    if (lang === 'pt-BR') return 'Olá Evans, estou no qs3dprinterfilament.com e quero um preço de filamento no atacado / OEM. FOB Foshan.';
    if (lang === 'ar') return 'مرحباً Evans، أكتب من qs3dprinterfilament.com وأريد سعر جملة / OEM للفيلمنت. FOB Foshan.';
    return 'Hi Evans, I am on qs3dprinterfilament.com and want a filament wholesale / OEM quote. FOB Foshan.';
  }

  function bindQuoteLinks(root) {
    const href = `https://wa.me/85253070568?text=${encodeURIComponent(quoteMessage())}`;
    (root || document).querySelectorAll('[data-wa-quote]').forEach((a) => {
      a.href = href;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    });
  }

  function bindWhatsAppTracking(root) {
    (root || document).querySelectorAll('a[href*="wa.me"]').forEach((a) => {
      if (a.dataset.waTracked) return;
      a.dataset.waTracked = '1';
      a.addEventListener('click', () => {
        if (typeof SiteAnalytics !== 'undefined') {
          SiteAnalytics.event('contact', { method: 'whatsapp', link_url: a.href });
        }
      });
    });
  }

  function bindAll(root) {
    (root || document).querySelectorAll('.inquiry-mini-form').forEach(bindForm);
    bindWhatsAppTracking(root);
  }

  /** 首页大表单 · 读取 ?product= / ?blog= 预填 */
  function prefillMainForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;
    try {
      const params = new URLSearchParams(window.location.search);
      const product = params.get('product');
      const blog = params.get('blog');
      const ta = form.querySelector('textarea[name="message"]');
      if (ta && (product || blog)) {
        ta.value = defaultMessage({ product: product || '', blog: blog || '' });
      }
      if (product || blog) {
        const hidden = document.createElement('input');
        hidden.type = 'hidden';
        hidden.name = 'inquiry_context';
        hidden.value = product || blog;
        form.appendChild(hidden);
      }
      if ((product || blog) && !window.location.hash
        && !(window.location.pathname === '/ru/contact' || window.location.pathname.startsWith('/ru/contact/'))) {
        window.location.hash = 'contact';
      }
    } catch (_) { /* */ }
  }

  function bootQuoteLinks() {
    bindQuoteLinks(document);
    bindWhatsAppTracking(document);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootQuoteLinks);
  } else {
    bootQuoteLinks();
  }
  document.addEventListener('langchange', bootQuoteLinks);

  return {
    CATALOG_HREF,
    contactHref,
    ctaButtons,
    renderMiniForm,
    bindForm,
    bindAll,
    bindQuoteLinks,
    prefillMainForm,
    defaultMessage,
  };
})();
