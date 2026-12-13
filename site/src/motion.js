/**
 * SeA9612 Portfolio — Motion & Micro-Interaction Controller
 * Owned by: Visual Design & Motion Lead (Antigravity)
 *
 * Exports:
 *   - initMotion(root = document): sets up header scroll elevation,
 *     top scroll-progress bar, proactive IntersectionObserver reveals,
 *     lightweight section scroll-spy (.is-active), and rAF-throttled
 *     fine-pointer card spotlighting with runtime reduced-motion support.
 *   - refreshMotion(root = document): reveals newly visible filtered items
 *     and re-observes any unrevealed [data-reveal] elements.
 */

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)';

let revealObserver = null;
let sectionObserver = null;
let initialized = false;
let motionEnabled = false;

function prefersReducedMotion() {
  return Boolean(window.matchMedia && window.matchMedia(REDUCED_MOTION_QUERY).matches);
}

function hasFineHoverPointer() {
  return Boolean(window.matchMedia && window.matchMedia(FINE_POINTER_QUERY).matches);
}

function ensureScrollProgressBar() {
  let bar = document.querySelector('.scroll-progress');
  if (!bar) {
    bar = document.createElement('div');
    bar.className = 'scroll-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.prepend(bar);
  }
  return bar;
}

function revealElement(el) {
  el.classList.add('is-visible');
  if (revealObserver) {
    revealObserver.unobserve(el);
  }
}

function revealImmediately(root = document) {
  root.querySelectorAll('[data-reveal]').forEach((el) => {
    el.style.removeProperty('--reveal-delay');
    revealElement(el);
  });
}

function revealVisibleInViewport(root = document) {
  const cutoff = (window.innerHeight || 900) + 48;
  const targets = root.querySelectorAll('[data-reveal]:not(.is-visible)');
  targets.forEach((el) => {
    if (el.hidden || el.closest('[hidden]')) return;
    const rect = el.getBoundingClientRect();
    if (rect.height === 0 && rect.width === 0) return;
    if (rect.top <= cutoff) {
      revealElement(el);
    }
  });
}

function clearSpotlightStyles(root = document) {
  root.querySelectorAll('.project-card').forEach((card) => {
    card.style.removeProperty('--mx');
    card.style.removeProperty('--my');
  });
}

function setupScrollEffects() {
  const header = document.querySelector('.site-header');
  ensureScrollProgressBar();

  let ticking = false;

  const update = () => {
    ticking = false;
    const scrollY = window.scrollY || window.pageYOffset || 0;

    if (header) {
      header.classList.toggle('is-scrolled', scrollY > 12);
    }

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;
    document.documentElement.style.setProperty('--scroll-progress', progress.toFixed(4));

    if (motionEnabled) {
      revealVisibleInViewport(document);
    }
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  window.addEventListener('hashchange', onScroll, { passive: true });
  update();
}

function setupSectionSpy() {
  if (typeof IntersectionObserver === 'undefined') return;
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const navLinks = Array.from(
    document.querySelectorAll('.desktop-nav a[href^="#"], .mobile-nav a[href^="#"]')
  );
  if (!sections.length || !navLinks.length) return;

  const setActive = (id) => {
    navLinks.forEach((link) => {
      const targetId = link.getAttribute('href')?.slice(1);
      const active = Boolean(id) && targetId === id;
      link.classList.toggle('is-active', active);
      if (active) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  if (sectionObserver) {
    sectionObserver.disconnect();
  }

  const ratios = new Map();
  sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
      });

      let bestId = '';
      let bestScore = 0;
      ratios.forEach((score, id) => {
        if (score > bestScore) {
          bestScore = score;
          bestId = id;
        }
      });

      if (bestId) {
        setActive(bestId);
      } else if ((window.scrollY || 0) < 160) {
        setActive('');
      }
    },
    {
      rootMargin: '-18% 0px -55% 0px',
      threshold: [0, 0.15, 0.35, 0.6],
    }
  );

  sections.forEach((section) => sectionObserver.observe(section));
}

function bindCardSpotlight(root = document) {
  if (!motionEnabled || !hasFineHoverPointer()) return;

  const cards = root.querySelectorAll('.project-card');
  cards.forEach((card) => {
    if (card.dataset.spotlightBound === 'true') return;
    card.dataset.spotlightBound = 'true';

    let rect = null;
    let rafId = 0;
    let lastX = 0;
    let lastY = 0;

    const flush = () => {
      rafId = 0;
      if (!motionEnabled || !rect) return;
      card.style.setProperty('--mx', `${(lastX - rect.left).toFixed(1)}px`);
      card.style.setProperty('--my', `${(lastY - rect.top).toFixed(1)}px`);
    };

    card.addEventListener(
      'pointerenter',
      () => {
        if (!motionEnabled || !hasFineHoverPointer()) return;
        rect = card.getBoundingClientRect();
      },
      { passive: true }
    );

    card.addEventListener(
      'pointermove',
      (event) => {
        if (!motionEnabled || !hasFineHoverPointer()) return;
        if (!rect) rect = card.getBoundingClientRect();
        lastX = event.clientX;
        lastY = event.clientY;
        if (!rafId) {
          rafId = window.requestAnimationFrame(flush);
        }
      },
      { passive: true }
    );

    card.addEventListener(
      'pointerleave',
      () => {
        rect = null;
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { passive: true }
    );
  });
}

function observeReveals(root = document) {
  // Always keep hero above-the-fold visible from first paint.
  document.querySelectorAll('.hero [data-reveal]').forEach((el) => {
    el.style.removeProperty('--reveal-delay');
    revealElement(el);
  });

  const targets = Array.from(root.querySelectorAll('[data-reveal]:not(.is-visible)'));
  if (!targets.length) return;

  if (!motionEnabled || typeof IntersectionObserver === 'undefined') {
    revealImmediately(root);
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        let batchIndex = 0;
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const delay = Math.min(batchIndex, 3) * 30;
          batchIndex += 1;
          entry.target.style.setProperty('--reveal-delay', `${delay}ms`);
          revealElement(entry.target);
        });
      },
      {
        rootMargin: '0px 0px 48px 0px',
        threshold: 0.01,
      }
    );
  }

  targets.forEach((el) => {
    if (el.hidden || el.closest('[hidden]')) return;
    revealObserver.observe(el);
  });

  revealVisibleInViewport(root);
}

function applyMotionPreference() {
  const reduced = prefersReducedMotion();
  motionEnabled = !reduced && typeof IntersectionObserver !== 'undefined';

  if (motionEnabled) {
    document.documentElement.classList.add('motion-ready');
  } else {
    document.documentElement.classList.remove('motion-ready');
    if (revealObserver) {
      revealObserver.disconnect();
      revealObserver = null;
    }
    revealImmediately(document);
    clearSpotlightStyles(document);
  }
}

export function refreshMotion(root = document) {
  if (!motionEnabled) {
    revealImmediately(root);
    return;
  }

  // Reveal currently visible project groups and cards immediately on filter updates
  // so filtered views never pause on blank cards.
  root.querySelectorAll('.project-group:not([hidden]) [data-reveal]:not(.is-visible)').forEach((el) => {
    if (!el.hidden) {
      el.style.setProperty('--reveal-delay', '0ms');
      revealElement(el);
    }
  });

  observeReveals(root);
  bindCardSpotlight(root);
}

export function initMotion(root = document) {
  if (!initialized) {
    initialized = true;
    applyMotionPreference();
    setupScrollEffects();
    setupSectionSpy();

    if (window.matchMedia) {
      const mq = window.matchMedia(REDUCED_MOTION_QUERY);
      const handleMotionChange = () => {
        applyMotionPreference();
        if (motionEnabled) {
          refreshMotion(document);
        }
      };
      if (typeof mq.addEventListener === 'function') {
        mq.addEventListener('change', handleMotionChange);
      }
    }
  }

  refreshMotion(root);
}
