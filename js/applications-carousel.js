/**
 * Homepage — Applications overlay carousel (ultralline-style)
 * Center slide + peek neighbors, infinite loop, auto-advance every 3s
 */
(function () {
  'use strict';

  var root = document.querySelector('[data-applications-carousel]');
  if (!root) return;

  var viewport = root.querySelector('.applications-carousel-viewport');
  var track = root.querySelector('.applications-carousel-track');
  var prevBtn = root.querySelector('[data-app-prev]');
  var nextBtn = root.querySelector('[data-app-next]');
  if (!viewport || !track) return;

  var originals = Array.prototype.slice.call(track.querySelectorAll('.application-slide'));
  var N = originals.length;
  if (!N) return;

  // [leading clones][originals][trailing clones] — seamless wrap
  originals.forEach(function (slide) {
    track.appendChild(slide.cloneNode(true));
  });
  originals.forEach(function (slide) {
    track.insertBefore(slide.cloneNode(true), track.firstChild);
  });

  var slides = track.querySelectorAll('.application-slide');
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mobileMq = window.matchMedia('(max-width: 768px)');
  var INTERVAL = 3000;
  var DURATION = 800;
  var GAP = 20;
  var idx = N;
  var timer = null;
  var animating = false;
  var touchStartX = 0;
  var touchDeltaX = 0;

  function isMobile() {
    return mobileMq.matches;
  }

  function slideWidthPx() {
    return isMobile() ? viewport.offsetWidth : Math.round(viewport.offsetWidth * 0.56);
  }

  function layoutSlides() {
    var w = slideWidthPx() + 'px';
    slides.forEach(function (slide) {
      slide.style.width = w;
      slide.style.flexBasis = w;
    });
  }

  function slideGap() {
    return isMobile() ? 0 : GAP;
  }

  function slideStep() {
    return slideWidthPx() + slideGap();
  }

  function centerOffset(index) {
    var step = slideStep();
    var viewW = viewport.offsetWidth;
    return (viewW / 2) - (step / 2) - (index * step);
  }

  function realIndex(index) {
    return ((index % N) + N) % N;
  }

  function markActive(index) {
    var real = realIndex(index);
    slides.forEach(function (slide, n) {
      var active = n === index;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', active ? 'false' : 'true');
      // keep clones of the same scene from competing for focus styles
      if (!active && realIndex(n) === real && n !== index) {
        slide.classList.remove('is-active');
      }
    });
  }

  function setActive(index, animate) {
    idx = index;
    markActive(idx);

    if (reducedMotion) {
      track.style.transition = 'none';
      track.style.transform = 'translate3d(0, 0, 0)';
      return;
    }

    var offset = centerOffset(idx);
    track.style.transition = animate === false ? 'none' : 'transform ' + DURATION + 'ms ease';
    track.style.transform = 'translate3d(' + offset + 'px, 0, 0)';
  }

  function normalizeLoop() {
    if (idx >= N * 2) {
      setActive(idx - N, false);
    } else if (idx < N) {
      setActive(idx + N, false);
    }
    animating = false;
  }

  function next() {
    if (reducedMotion || animating) return;
    animating = true;
    setActive(idx + 1, true);
  }

  function prev() {
    if (reducedMotion || animating) return;
    animating = true;
    setActive(idx - 1, true);
  }

  function stop() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function start() {
    if (reducedMotion || N < 2) return;
    stop();
    timer = setInterval(next, INTERVAL);
  }

  function onResize() {
    layoutSlides();
    setActive(idx, false);
    animating = false;
  }

  track.addEventListener('transitionend', function (e) {
    if (e.target !== track || e.propertyName !== 'transform') return;
    normalizeLoop();
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', function () {
      prev();
      start();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      next();
      start();
    });
  }

  root.addEventListener('mouseenter', stop);
  root.addEventListener('mouseleave', start);
  root.addEventListener('focusin', stop);
  root.addEventListener('focusout', function (e) {
    if (!root.contains(e.relatedTarget)) start();
  });

  root.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prev();
      start();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      next();
      start();
    }
  });

  viewport.addEventListener('touchstart', function (e) {
    if (!isMobile() || reducedMotion) return;
    touchStartX = e.changedTouches[0].clientX;
    touchDeltaX = 0;
    stop();
  }, { passive: true });

  viewport.addEventListener('touchmove', function (e) {
    if (!isMobile() || reducedMotion) return;
    touchDeltaX = e.changedTouches[0].clientX - touchStartX;
  }, { passive: true });

  viewport.addEventListener('touchend', function () {
    if (!isMobile() || reducedMotion) return;
    if (Math.abs(touchDeltaX) > 40) {
      if (touchDeltaX < 0) next();
      else prev();
    }
    start();
  }, { passive: true });

  mobileMq.addEventListener('change', onResize);
  window.addEventListener('resize', onResize);

  if (reducedMotion) {
    layoutSlides();
    slides[N].classList.add('is-active');
    slides[N].setAttribute('aria-hidden', 'false');
    for (var i = 0; i < slides.length; i++) {
      if (i !== N) slides[i].setAttribute('aria-hidden', 'true');
    }
    if (prevBtn) prevBtn.hidden = true;
    if (nextBtn) nextBtn.hidden = true;
  } else {
    layoutSlides();
    setActive(N, false);
    start();
  }
})();
