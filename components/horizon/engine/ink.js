/*
 * Transición de tema con mancha de tinta orgánica (Ink Bleed).
 * Basada en Ink Bleed, Copyright (c) 2026 Codemure, licencia MIT
 * (assets/ink-bleed-LICENSE.txt). Sin estado global; lista para React.
 */

const DURATION_MS = 820;
const CONTOUR_POINTS = 240;

function organicHarmonic(angle, phase) {
  return (
    Math.sin(angle * 2.0 + 0.65 + phase * 0.5) * 0.24 +
    Math.sin(angle * 3.0 - 1.10 + phase * 0.8) * 0.30 +
    Math.sin(angle * 5.0 + 2.05 - phase * 1.1) * 0.22 +
    Math.sin(angle * 7.0 - 0.52 + phase * 1.5) * 0.14 +
    Math.sin(angle * 11.0 + 1.48 - phase * 1.9) * 0.08 +
    Math.sin(angle * 17.0 - 2.30 + phase * 2.4) * 0.05
  );
}

function smoothClosedPath(pts) {
  const n = pts.length;
  const mx = (a, b) => `${((a[0] + b[0]) * 0.5).toFixed(1)} ${((a[1] + b[1]) * 0.5).toFixed(1)}`;
  let d = `M${mx(pts[n - 1], pts[0])}`;
  for (let i = 0; i < n; i++) {
    const p = pts[i];
    const next = pts[(i + 1) % n];
    d += `Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${mx(p, next)}`;
  }
  return `${d}Z`;
}

function inkContour(x, y, maxReach, t) {
  const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const radius = Math.max(18, (eased * 0.86 + t * 0.14) * maxReach * 1.24);
  const settle = 1.0 - Math.pow(Math.max(0, (t - 0.80) / 0.20), 2);
  const irreg = 0.86 + 0.14 * Math.sin(t * Math.PI);
  const pts = new Array(CONTOUR_POINTS);

  for (let i = 0; i < CONTOUR_POINTS; i++) {
    const a = (i / CONTOUR_POINTS) * Math.PI * 2;
    const h = organicHarmonic(a, t * 1.65);
    const lobeA = Math.pow(Math.max(0, Math.sin(a * 4.0 + 0.9 - t * 0.7)), 3) * 0.22;
    const lobeB = Math.pow(Math.max(0, Math.sin(a * 9.0 - 1.7 + t * 1.2)), 2) * 0.11;
    const r = Math.max(8, radius * (1 + (h * 0.24 + lobeA + lobeB) * irreg * settle));
    pts[i] = [x + Math.cos(a) * r, y + Math.sin(a) * r];
  }
  return smoothClosedPath(pts);
}

export function createInkController({ applyTheme, getHoleCenter }) {
  let active = null;
  let originButton = null;
  let destroyed = false;

  function runAt(x, y, reach, t) {
    document.documentElement.style.setProperty('--ink-shape', `path("${inkContour(x, y, reach, t)}")`);
  }

  function finalize(change, targetTheme) {
    if (active !== change) return;
    active = null;
    if (change.raf) window.cancelAnimationFrame(change.raf);
    if (!destroyed && document.documentElement.dataset.theme !== targetTheme) {
      applyTheme(targetTheme);
    }
    change.transition?.skipTransition?.();
    delete document.documentElement.dataset.ink;
    document.documentElement.style.removeProperty('--ink-shape');
  }

  function step(change, now) {
    if (destroyed || active !== change || change.frozen) return;
    const dt = Math.min(50, now - (change.last ?? now));
    change.last = now;
    change.t = Math.min(1, Math.max(0, change.t + (dt / DURATION_MS) * change.direction));
    runAt(change.x, change.y, change.reach, change.t);

    if (change.t >= 1) finalize(change, change.to);
    else if (change.t <= 0 && change.direction < 0) finalize(change, change.from);
    else change.raf = window.requestAnimationFrame((ts) => step(change, ts));
  }

  function toggle(button, opts = {}) {
    if (destroyed) return;
    if (active && !opts.forceSeek) {
      active.direction = active.direction === 1 ? -1 : 1;
      return;
    }

    const root = document.documentElement;
    const from = root.dataset.theme === 'light' ? 'light' : 'dark';
    const to = opts.to || (from === 'light' ? 'dark' : 'light');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!document.startViewTransition || reduced) {
      applyTheme(to);
      return;
    }

    originButton = button;
    const hole = getHoleCenter?.();
    let x, y;
    if (hole) {
      x = hole.x;
      y = hole.y;
    } else {
      const rect = button?.getBoundingClientRect();
      x = rect && rect.width > 0 ? rect.left + rect.width * 0.5 : window.innerWidth - 48;
      y = rect && rect.height > 0 ? rect.top + rect.height * 0.5 : 32;
    }

    const reach = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const change = {
      from,
      to,
      x,
      y,
      reach,
      t: opts.freezeMs !== undefined ? Math.min(1, Math.max(0, opts.freezeMs / DURATION_MS)) : 0,
      direction: 1,
      raf: 0,
      last: undefined,
      frozen: opts.freezeMs !== undefined,
      transition: null,
    };

    active = change;
    root.dataset.ink = '1';
    runAt(x, y, reach, change.t);

    change.transition = document.startViewTransition(() => {
      applyTheme(to);
    });

    change.transition.ready.then(
      () => {
        if (destroyed || active !== change) return;
        runAt(x, y, reach, change.t);
        if (!change.frozen) {
          change.raf = window.requestAnimationFrame((ts) => step(change, ts));
        }
      },
      () => finalize(change, change.direction > 0 ? to : from)
    );
  }

  const onDocClick = (e) => {
    if (destroyed || !active || !originButton || active.frozen) return;
    if (originButton.contains(e.target)) return;
    const r = originButton.getBoundingClientRect();
    if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) {
      toggle(originButton);
    }
  };

  const onResize = () => {
    if (active && !active.frozen) {
      finalize(active, active.direction > 0 ? active.to : active.from);
    }
  };

  document.addEventListener('click', onDocClick);
  window.addEventListener('resize', onResize);

  return {
    toggle,
    freezeAt(button, ms) { toggle(button, { freezeMs: ms }); },
    isActive() { return Boolean(active); },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      if (active) finalize(active, active.direction > 0 ? active.to : active.from);
      document.removeEventListener('click', onDocClick);
      window.removeEventListener('resize', onResize);
      originButton = null;
    },
  };
}
