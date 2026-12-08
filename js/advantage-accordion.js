/**
 * Homepage — Advantage section accordion (Ultralline-style)
 * Desktop: left accordion + right image stack; auto-advance every 5s
 */
(function () {
  'use strict';

  const root = document.querySelector('[data-advantage-accordion]');
  if (!root) return;

  const items = root.querySelectorAll('.advantage-item');
  const stackItems = root.querySelectorAll('.advantage-stack-item');
  if (!items.length) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const INTERVAL = 5000;
  let idx = 0;
  let timer = null;

  function isDesktopMatch() {
    return window.matchMedia('(min-width: 769px)').matches;
  }

  function panelHeight(panel) {
    if (!panel) return 0;
    panel.style.height = 'auto';
    const h = panel.scrollHeight;
    panel.style.height = '';
    return h;
  }

  function collapsePanel(item) {
    const panel = item.querySelector('.advantage-item-panel');
    const trigger = item.querySelector('.advantage-item-trigger');
    if (!panel) return;

    if (isDesktopMatch()) {
      panel.style.height = '0';
      panel.hidden = true;
    } else {
      panel.style.height = panel.scrollHeight + 'px';
      panel.offsetHeight;
      panel.style.height = '0';
      panel.hidden = true;
    }
    if (trigger) {
      trigger.setAttribute('aria-expanded', 'false');
      trigger.setAttribute('aria-selected', 'false');
    }
  }

  function expandPanel(item) {
    const panel = item.querySelector('.advantage-item-panel');
    const trigger = item.querySelector('.advantage-item-trigger');
    if (!panel) return;

    panel.hidden = false;
    if (isDesktopMatch()) {
      /* Let CSS flex match left column height to the right image */
      panel.style.height = 'auto';
    } else {
      panel.style.height = '0';
      panel.offsetHeight;
      panel.style.height = panelHeight(panel) + 'px';
    }
    if (trigger) {
      trigger.setAttribute('aria-expanded', 'true');
      trigger.setAttribute('aria-selected', 'true');
    }
  }

  function restartLine(item) {
    const line = item.querySelector('.advantage-item-line');
    if (!line || reducedMotion) return;
    line.style.animation = 'none';
    line.offsetHeight;
    line.style.animation = '';
  }

  function setActive(i) {
    idx = (i + items.length) % items.length;

    items.forEach(function (item, n) {
      const active = n === idx;
      item.classList.toggle('is-active', active);
      if (active) {
        expandPanel(item);
        restartLine(item);
      } else {
        collapsePanel(item);
      }
    });

    stackItems.forEach(function (stack, n) {
      stack.classList.toggle('is-active', n === idx);
    });

  }

  function next() {
    setActive(idx + 1);
  }

  function stop() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function start() {
    if (reducedMotion || items.length < 2) return;
    stop();
    timer = setInterval(next, INTERVAL);
  }

  items.forEach(function (item) {
    const trigger = item.querySelector('.advantage-item-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', function () {
      setActive(Number(item.dataset.advIndex));
      start();
    });
  });

  root.addEventListener('mouseenter', stop);
  root.addEventListener('mouseleave', start);
  root.addEventListener('focusin', stop);
  root.addEventListener('focusout', function (e) {
    if (!root.contains(e.relatedTarget)) start();
  });

  if (reducedMotion) {
    setActive(0);
    items.forEach(function (item, n) {
      if (n !== 0) collapsePanel(item);
    });
  } else {
    setActive(0);
    start();
  }
})();
