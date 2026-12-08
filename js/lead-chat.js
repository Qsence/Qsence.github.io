/**
 * Homepage live chat · qualification + /api/chat
 */
(function () {
  'use strict';

  const ENDPOINT = '/api/chat';
  const STORE_KEY = 'qs-lead-chat-v1';
  const VERSION = '20261022chat';

  function lang() {
    if (typeof I18n !== 'undefined' && I18n.getCurrentLang) return I18n.getCurrentLang();
    return (document.documentElement.lang || 'en').trim() || 'en';
  }

  function isZh() {
    const l = lang();
    return l === 'zh' || l === 'zh-TW';
  }

  function copy() {
    if (isZh()) {
      return {
        title: '在线询盘',
        subtitle: '乾硕工厂 · 耗材批发 / OEM',
        placeholder: '输入您的问题或需求…',
        send: '发送',
        open: '询盘对话',
        close: '关闭',
        err: '暂时无法连接，请稍后再试，或用右侧 WhatsApp。',
      };
    }
    return {
      title: 'Live chat',
      subtitle: 'Qianshuo factory · wholesale / OEM',
      placeholder: 'Ask about filament or leave your requirement…',
      send: 'Send',
      open: 'Chat with us',
      close: 'Close',
      err: 'Chat is busy. Please try again, or use WhatsApp on the right.',
    };
  }

  function uid() {
    return 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }

  function loadState() {
    try {
      const raw = sessionStorage.getItem(STORE_KEY);
      if (!raw) return null;
      const s = JSON.parse(raw);
      if (!s || !Array.isArray(s.messages)) return null;
      return s;
    } catch {
      return null;
    }
  }

  function saveState(s) {
    try {
      sessionStorage.setItem(STORE_KEY, JSON.stringify({
        sessionId: s.sessionId,
        messages: s.messages.slice(-24),
        lead: s.lead || {},
        emailed: !!s.emailed,
      }));
    } catch { /* ignore */ }
  }

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function nl2br(s) {
    return esc(s).replace(/\n/g, '<br>');
  }

  const state = loadState() || {
    sessionId: uid(),
    messages: [],
    lead: {},
    emailed: false,
  };

  let open = false;
  let sending = false;
  let booting = false;

  function mount() {
    const t = copy();
    const root = document.createElement('div');
    root.className = 'lead-chat';
    root.setAttribute('data-v', VERSION);
    root.innerHTML = `
      <button type="button" class="lead-chat-launcher" aria-label="${esc(t.open)}">
        <svg class="lead-chat-launcher-icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path fill="currentColor" d="M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5 5v-5H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm3 5v2h10V9H7zm0 4v2h7v-2H7z"/>
        </svg>
        <span class="lead-chat-launcher-dot" hidden></span>
      </button>
      <section class="lead-chat-panel" hidden>
        <header class="lead-chat-head">
          <div>
            <p class="lead-chat-title">${esc(t.title)}</p>
            <p class="lead-chat-sub">${esc(t.subtitle)}</p>
          </div>
          <button type="button" class="lead-chat-x" aria-label="${esc(t.close)}">×</button>
        </header>
        <div class="lead-chat-log" role="log" aria-live="polite"></div>
        <div class="lead-chat-chips" hidden></div>
        <form class="lead-chat-form">
          <input type="text" name="_honey" tabindex="-1" autocomplete="off" class="lead-chat-honey" aria-hidden="true" />
          <textarea name="msg" rows="1" required maxlength="1600" placeholder="${esc(t.placeholder)}"></textarea>
          <button type="submit">${esc(t.send)}</button>
        </form>
      </section>`;
    document.body.appendChild(root);

    const launcher = root.querySelector('.lead-chat-launcher');
    const panel = root.querySelector('.lead-chat-panel');
    const log = root.querySelector('.lead-chat-log');
    const chips = root.querySelector('.lead-chat-chips');
    const form = root.querySelector('.lead-chat-form');
    const ta = form.querySelector('textarea');
    const honey = form.querySelector('.lead-chat-honey');
    const dot = root.querySelector('.lead-chat-launcher-dot');

    function renderMessages() {
      log.innerHTML = state.messages.map((m) => (
        `<div class="lead-chat-bubble lead-chat-bubble-${m.role === 'assistant' ? 'bot' : 'user'}">${nl2br(m.content)}</div>`
      )).join('');
      log.scrollTop = log.scrollHeight;
    }

    function renderChips(list) {
      if (!list || !list.length) {
        chips.hidden = true;
        chips.innerHTML = '';
        return;
      }
      chips.hidden = false;
      chips.innerHTML = list.map((c) => `<button type="button" class="lead-chat-chip">${esc(c)}</button>`).join('');
    }

    function setOpen(next) {
      open = next;
      panel.hidden = !open;
      launcher.classList.toggle('is-open', open);
      root.classList.toggle('is-open', open);
      if (open) {
        dot.hidden = true;
        ta.focus();
        log.scrollTop = log.scrollHeight;
      }
    }

    async function post(payload) {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      return res.json();
    }

    async function sendUser(text, honeyVal) {
      const msg = String(text || '').trim();
      if (!msg || sending) return;
      sending = true;
      state.messages.push({ role: 'user', content: msg });
      renderMessages();
      renderChips([]);
      ta.value = '';
      ta.style.height = 'auto';
      const typing = document.createElement('div');
      typing.className = 'lead-chat-bubble lead-chat-bubble-bot lead-chat-typing';
      typing.textContent = '…';
      log.appendChild(typing);
      log.scrollTop = log.scrollHeight;
      try {
        const data = await post({
          action: 'message',
          sessionId: state.sessionId,
          lang: lang(),
          messages: state.messages,
          lead: state.lead,
          alreadyEmailed: state.emailed,
          _honey: honeyVal || '',
        });
        typing.remove();
        if (data && data.lead) state.lead = data.lead;
        if (data && data.emailed) state.emailed = true;
        const reply = (data && data.reply) || copy().err;
        state.messages.push({ role: 'assistant', content: reply });
        renderMessages();
        renderChips(data && data.chips);
        saveState(state);
      } catch {
        typing.remove();
        state.messages.push({ role: 'assistant', content: copy().err });
        renderMessages();
      } finally {
        sending = false;
      }
    }

    async function boot() {
      if (state.messages.length) {
        renderMessages();
        return;
      }
      if (booting) return;
      booting = true;
      try {
        const data = await post({
          action: 'message',
          sessionId: state.sessionId,
          lang: lang(),
          messages: [],
          lead: {},
          alreadyEmailed: false,
        });
        const reply = data && data.reply;
        if (reply) {
          state.messages.push({ role: 'assistant', content: reply });
          if (data.lead) state.lead = data.lead;
          renderMessages();
          renderChips(data.chips);
          saveState(state);
        }
      } catch {
        state.messages.push({ role: 'assistant', content: greetingFallback() });
        renderMessages();
        renderChips(isZh() ? ['个人使用', '公司采购'] : ['Personal use', 'Company / wholesale']);
      } finally {
        booting = false;
      }
    }

    function greetingFallback() {
      return isZh()
        ? '您好，我是乾硕耗材销售助手。请问是个人使用，还是公司采购？'
        : 'Hi, this is Qianshuo filament sales. Is this for personal use, or for a company?';
    }

    function flush() {
      if (state.emailed) return;
      const has = state.lead && (state.lead.email || state.lead.whatsapp || state.lead.social || state.lead.products);
      if (!has) return;
      const payload = {
        action: 'flush',
        sessionId: state.sessionId,
        lang: lang(),
        messages: state.messages,
        lead: state.lead,
        alreadyEmailed: state.emailed,
      };
      try {
        fetch(ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          keepalive: true,
        });
        state.emailed = true;
        saveState(state);
      } catch { /* ignore */ }
    }

    launcher.addEventListener('click', () => {
      setOpen(!open);
      if (open) boot();
    });
    root.querySelector('.lead-chat-x').addEventListener('click', () => setOpen(false));

    chips.addEventListener('click', (e) => {
      const btn = e.target.closest('.lead-chat-chip');
      if (!btn) return;
      sendUser(btn.textContent);
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      sendUser(ta.value, honey.value);
    });

    ta.addEventListener('input', () => {
      ta.style.height = 'auto';
      ta.style.height = Math.min(ta.scrollHeight, 96) + 'px';
    });
    ta.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        form.requestSubmit();
      }
    });

    window.addEventListener('pagehide', flush);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') flush();
    });

    if (state.messages.length) dot.hidden = false;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
