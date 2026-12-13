/**
 * SeA9612 Portfolio — Motion & Micro-Interaction Controller
 * Owned by: Visual Design & Motion Lead (Antigravity)
 *
 * Exports:
 *   - initMotion(root = document): sets up header scroll elevation,
 *     top scroll-progress bar, IntersectionObserver reveals, and
 *     fine-pointer card spotlighting.
 *   - refreshMotion(root = document): re-observes dynamically rendered
 *     [data-reveal] elements and binds spotlight handlers on new cards.
 */

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
const FINE_POINTER_QUERY = '(pointer: fine)';

let revealObserver = null;
let initialized = false;

function prefersReducedMotion() {
  return Boolean(window.matchMedia && window.matchMedia(REDUCED_MOTION_QUERY).matches);
}

function hasFinePointer() {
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
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  update();
}

function revealImmediately(root = document) {
  const targets = root.querySelectorAll('[data-reveal]');
  targets.forEach((el) => {
    el.classList.add('is-visible');
  });
}

function bindCardSpotlight(root = document) {
  if (prefersReducedMotion() || !hasFinePointer()) return;

  const cards = root.querySelectorAll('.project-card');
  cards.forEach((card) => {
    if (card.dataset.spotlightBound === 'true') return;
    card.dataset.spotlightBound = 'true';

    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      card.style.setProperty('--mx', `${x.toFixed(1)}px`);
      card.style.setProperty('--my', `${y.toFixed(1)}px`);
    });
  });
}

function observeReveals(root = document) {
  const targets = Array.from(root.querySelectorAll('[data-reveal]:not(.is-visible)'));
  if (!targets.length) return;

  if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
    revealImmediately(root);
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        });
      },
      {
        rootMargin: '0px 0px -8% 0px',
        threshold: 0.08,
      }
    );
  }

  targets.forEach((el, index) => {
    if (!el.style.getPropertyValue('--reveal-delay')) {
      const stagger = Math.min(index % 6, 5) * 55;
      el.style.setProperty('--reveal-delay', `${stagger}ms`);
    }
    revealObserver.observe(el);
  });
}

export function refreshMotion(root = document) {
  observeReveals(root);
  bindCardSpotlight(root);
}

export function initMotion(root = document) {
  if (!initialized) {
    initialized = true;
    setupScrollEffects();

    if (window.matchMedia) {
      const mq = window.matchMedia(REDUCED_MOTION_QUERY);
      const handleMotionChange = () => {
        if (mq.matches) {
          revealImmediately(document);
        }
      };
      if (typeof mq.addEventListener === 'function') {
        mq.addEventListener('change', handleMotionChange);
      }
    }
  }

  refreshMotion(root);
}
