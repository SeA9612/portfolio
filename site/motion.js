// SeA9612 SERVICE (v7) — Motion Controller
// Respects prefers-reduced-motion initially and on live OS preference changes.

const REDUCE_QUERY = '(prefers-reduced-motion: reduce)';

export function initMotion() {
  const mql = typeof window !== 'undefined' && window.matchMedia
    ? window.matchMedia(REDUCE_QUERY)
    : null;

  let reduced = Boolean(mql && mql.matches);
  let stageTimer = 0;
  let briefTimer = 0;

  function applyState(isReduced) {
    reduced = Boolean(isReduced);
    document.documentElement.dataset.motion = reduced ? 'reduced' : 'full';
    if (reduced) {
      document.querySelectorAll('.is-transitioning, .is-updated').forEach((el) => {
        el.classList.remove('is-transitioning', 'is-updated');
      });
    }
  }

  applyState(reduced);

  if (mql) {
    const onChange = (event) => applyState(event.matches);
    if (typeof mql.addEventListener === 'function') {
      mql.addEventListener('change', onChange);
    } else if (typeof mql.addListener === 'function') {
      mql.addListener(onChange);
    }
  }

  function transitionStage(el) {
    if (!el || reduced) return;
    window.clearTimeout(stageTimer);
    el.classList.remove('is-transitioning');
    void el.offsetWidth;
    el.classList.add('is-transitioning');
    stageTimer = window.setTimeout(() => {
      el.classList.remove('is-transitioning');
    }, 200);
  }

  function flashBrief(el) {
    if (!el || reduced) return;
    window.clearTimeout(briefTimer);
    el.classList.remove('is-updated');
    void el.offsetWidth;
    el.classList.add('is-updated');
    briefTimer = window.setTimeout(() => {
      el.classList.remove('is-updated');
    }, 320);
  }

  return {
    transitionStage,
    flashBrief,
    isReduced: () => reduced,
  };
}
