import { VERT_SRC, FRAG_SRC } from './shader.js';

const LOAD_MS = 1550;
const FLASH_MS = 260;
const COLLAPSE_MS = 560;
const TOTAL_INTRO_MS = LOAD_MS + FLASH_MS + COLLAPSE_MS;
const SESSION_KEY = 'horizonte-luces-intro-done';

function compile(gl, type, src) {
  const sh = gl.createShader(type);
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    const info = gl.getShaderInfoLog(sh) || 'Shader compile error';
    gl.deleteShader(sh);
    throw new Error(info);
  }
  return sh;
}

function createProgram(gl) {
  const vs = compile(gl, gl.VERTEX_SHADER, VERT_SRC);
  const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    const info = gl.getProgramInfoLog(prog) || 'Program link error';
    gl.deleteProgram(prog);
    throw new Error(info);
  }
  return prog;
}

export function initHorizon({
  canvas,
  heroSection,
  runway: runwayOpt,
  loaderEl,
  counterEl,
  onPhase,
  forceIntro: forceIntroOpt,
  freezeMs: freezeMsOpt,
  sessionKey = SESSION_KEY,
}) {
  const params = new URLSearchParams(window.location.search);
  const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const forceIntro = forceIntroOpt ?? params.has('intro');
  const freezeParam = params.get('freeze');
  const freezeMs = freezeMsOpt !== undefined
    ? freezeMsOpt
    : freezeParam !== null && !Number.isNaN(Number(freezeParam))
      ? Number(freezeParam)
      : null;

  let seen = false;
  try { seen = window.sessionStorage.getItem(sessionKey) === '1'; } catch { seen = false; }

  let shouldRunIntro = !reducedQuery.matches && (forceIntro || freezeMs !== null || !seen);
  if (freezeMs !== null && freezeMs >= TOTAL_INTRO_MS) shouldRunIntro = false;

  const gl = canvas.getContext('webgl2', {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: 'high-performance',
    preserveDrawingBuffer: false,
  });

  if (!gl) {
    document.documentElement.dataset.webgl = 'off';
    if (loaderEl) loaderEl.hidden = true;
    onPhase?.('idle', 1);
    return {
      setPaused() {},
      setTheme() {},
      renderNow() {},
      setScroll() {},
      skipIntro() {},
      replayIntro() {},
      getHoleCenter() { return null; },
      getState() { return { mode: 'fallback', p95Ms: 0, avgMs: 0, samples: 0 }; },
      destroy() { delete document.documentElement.dataset.webgl; },
    };
  }

  let destroyed = false;
  const program = createProgram(gl);
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);

  const loc = {
    res: gl.getUniformLocation(program, 'u_res'),
    dpr: gl.getUniformLocation(program, 'u_dpr'),
    time: gl.getUniformLocation(program, 'u_time'),
    loader: gl.getUniformLocation(program, 'u_loader'),
    flash: gl.getUniformLocation(program, 'u_flash'),
    collapse: gl.getUniformLocation(program, 'u_collapse'),
    scroll: gl.getUniformLocation(program, 'u_scroll'),
    light: gl.getUniformLocation(program, 'u_light'),
    isMobile: gl.getUniformLocation(program, 'u_isMobile'),
    pointer: gl.getUniformLocation(program, 'u_pointer'),
    ptrActive: gl.getUniformLocation(program, 'u_ptrActive'),
    ripples: gl.getUniformLocation(program, 'u_ripples'),
  };

  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let width = 1;
  let height = 1;
  let isLight = document.documentElement.dataset.theme === 'light' ? 1 : 0;
  let paused = false;
  let heroVisible = true;
  let pageHidden = document.hidden;
  let rafId = 0;
  let lastTs = 0;
  let orbitTime = 0;
  let scrollProgress = 0;
  let assetTimer = 0;

  let introActive = shouldRunIntro;
  let introElapsed = freezeMs !== null ? Math.max(0, freezeMs) : 0;
  let displayedLoader = freezeMs !== null ? Math.min(1, freezeMs / LOAD_MS) : 0;
  let lastPhase = '';

  let ptrTargetX = 0, ptrTargetY = 0;
  let ptrX = 0, ptrY = 0;
  let ptrActiveTarget = 0, ptrActive = 0;

  const ripples = [
    { x: 0, y: 0, r: 0, a: 0 },
    { x: 0, y: 0, r: 0, a: 0 },
    { x: 0, y: 0, r: 0, a: 0 },
  ];
  let rippleIdx = 0;
  const frameDurations = [];
  const rippleData = new Float32Array(12);
  const runway = runwayOpt || heroSection.closest('.hero-runway') || heroSection;

  function resize() {
    if (destroyed) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = heroSection.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height || window.innerHeight));
    width = Math.round(w * dpr);
    height = Math.round(h * dpr);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    gl.viewport(0, 0, width, height);
    renderFrame();
  }

  function trackAssets() {
    if (document.fonts?.ready) {
      document.fonts.ready.catch(() => {});
    }
    assetTimer = window.setTimeout(() => { assetTimer = 0; }, Math.max(0, LOAD_MS - 200));
  }

  function computeIntroValues() {
    if (!introActive) {
      return { loader: 1, flash: 0, collapse: 1, phase: 'idle', heroAlpha: 1, counterAlpha: 0 };
    }
    const t = introElapsed;
    if (t < LOAD_MS) {
      const p = Math.min(1, t / LOAD_MS);
      const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      const target = Math.min(1, eased * 0.55 + p * 0.45);
      displayedLoader = freezeMs !== null ? target : Math.min(1, Math.max(displayedLoader, target));
      return { loader: displayedLoader, flash: 0, collapse: 0, phase: 'loading', heroAlpha: 0, counterAlpha: 1 };
    }
    if (t < LOAD_MS + FLASH_MS) {
      const fp = (t - LOAD_MS) / FLASH_MS;
      const flash = Math.sin(fp * Math.PI);
      const cFade = Math.max(0, 1 - fp * 1.25);
      return { loader: 1, flash, collapse: fp * 0.1, phase: 'flash', heroAlpha: 0, counterAlpha: cFade };
    }
    if (t < TOTAL_INTRO_MS) {
      const cp = (t - LOAD_MS - FLASH_MS) / COLLAPSE_MS;
      const hAlpha = Math.max(0, Math.min(1, (cp - 0.18) / 0.65));
      return {
        loader: 1,
        flash: Math.max(0, (1 - cp / 0.35) * 0.16),
        collapse: 0.1 + cp * 0.9,
        phase: 'collapsing',
        heroAlpha: hAlpha,
        counterAlpha: 0,
      };
    }
    return { loader: 1, flash: 0, collapse: 1, phase: 'idle', heroAlpha: 1, counterAlpha: 0 };
  }

  function finishIntro() {
    introActive = false;
    try { window.sessionStorage.setItem(sessionKey, '1'); } catch {}
    if (loaderEl) loaderEl.hidden = true;
    document.documentElement.dataset.phase = 'idle';
    document.documentElement.dataset.intro = 'done';
    heroSection.style.setProperty('--hero-intro-opacity', '1');
    onPhase?.('idle', 1);
  }

  function syncPhaseUI(state) {
    if (state.phase !== lastPhase) {
      lastPhase = state.phase;
      document.documentElement.dataset.phase = state.phase;
      document.documentElement.dataset.intro = state.phase;
      if (loaderEl) loaderEl.hidden = state.phase === 'idle' || state.phase === 'collapsing';
      onPhase?.(state.phase, state.collapse);
    }

    heroSection.style.setProperty('--hero-intro-opacity', state.heroAlpha.toFixed(3));
    if (!loaderEl || !counterEl) return;
    if (state.phase === 'loading') {
      counterEl.textContent = String(Math.min(100, Math.round(state.loader * 100))).padStart(3, '0');
      loaderEl.style.setProperty('--counter-opacity', '1');
    } else if (state.phase === 'flash') {
      counterEl.textContent = '100';
      loaderEl.style.setProperty('--counter-opacity', state.counterAlpha.toFixed(3));
    } else {
      loaderEl.style.setProperty('--counter-opacity', '0');
    }
  }

  function renderFrame() {
    if (destroyed) return;
    const startPerf = performance.now();
    const state = computeIntroValues();
    syncPhaseUI(state);

    const isMobile = width / dpr < 640 ? 1.0 : 0.0;
    for (let i = 0; i < 3; i++) {
      rippleData[i * 4 + 0] = ripples[i].x;
      rippleData[i * 4 + 1] = ripples[i].y;
      rippleData[i * 4 + 2] = ripples[i].r;
      rippleData[i * 4 + 3] = ripples[i].a;
    }

    gl.useProgram(program);
    gl.bindVertexArray(vao);
    gl.uniform2f(loc.res, width, height);
    gl.uniform1f(loc.dpr, dpr);
    gl.uniform1f(loc.time, orbitTime);
    gl.uniform1f(loc.loader, state.loader);
    gl.uniform1f(loc.flash, state.flash);
    gl.uniform1f(loc.collapse, state.collapse);
    gl.uniform1f(loc.scroll, scrollProgress);
    gl.uniform1f(loc.light, isLight);
    gl.uniform1f(loc.isMobile, isMobile);
    gl.uniform2f(loc.pointer, ptrX, ptrY);
    gl.uniform1f(loc.ptrActive, ptrActive);
    gl.uniform4fv(loc.ripples, rippleData);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    const dur = performance.now() - startPerf;
    if (frameDurations.length >= 180) frameDurations.shift();
    frameDurations.push(dur);
  }

  function canLoop() {
    if (destroyed || freezeMs !== null || pageHidden || !heroVisible) return false;
    if (paused || reducedQuery.matches) return introActive;
    return true;
  }

  function tick(ts) {
    rafId = 0;
    if (destroyed) return;
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
    lastTs = ts;

    if (introActive) {
      introElapsed += dt * 1000;
      if (introElapsed >= TOTAL_INTRO_MS) finishIntro();
    }
    if (!paused && !reducedQuery.matches) orbitTime += dt;

    ptrX += (ptrTargetX - ptrX) * Math.min(1, dt * 6.5);
    ptrY += (ptrTargetY - ptrY) * Math.min(1, dt * 6.5);
    ptrActive += (ptrActiveTarget - ptrActive) * Math.min(1, dt * 4.5);

    let hasRipple = false;
    for (let i = 0; i < 3; i++) {
      const rp = ripples[i];
      if (rp.a > 0.002) {
        rp.r += dt * 520 * dpr;
        rp.a *= Math.pow(0.24, dt);
        if (rp.a <= 0.002) rp.a = 0;
        else hasRipple = true;
      }
    }

    renderFrame();
    if (canLoop() || hasRipple) rafId = window.requestAnimationFrame(tick);
    else lastTs = 0;
  }

  function ensureLoop() {
    if (!destroyed && !rafId && canLoop()) {
      lastTs = 0;
      rafId = window.requestAnimationFrame(tick);
    }
  }

  function updateScroll() {
    if (destroyed) return;
    const rect = runway.getBoundingClientRect();
    const travel = Math.max(1, runway.offsetHeight - window.innerHeight);
    // Con movimiento reducido la portada no es fija: el agujero sale entero.
    scrollProgress = reducedQuery.matches
      ? 0
      : Math.min(1, Math.max(0, -rect.top / travel));
    heroSection.style.setProperty('--hero-scroll', scrollProgress.toFixed(4));
    if (heroVisible) renderFrame();
  }

  function skipIntro() {
    if (destroyed || !introActive || freezeMs !== null) return;
    finishIntro();
    renderFrame();
    ensureLoop();
  }

  function replayIntro() {
    if (destroyed) return;
    introActive = true;
    introElapsed = 0;
    displayedLoader = 0;
    lastPhase = '';
    if (loaderEl) loaderEl.hidden = false;
    ensureLoop();
  }

  function spawnRipple(clientX, clientY) {
    if (destroyed || paused || reducedQuery.matches || introActive) return;
    const rect = heroSection.getBoundingClientRect();
    const rp = ripples[rippleIdx % 3];
    rippleIdx += 1;
    rp.x = (clientX - (rect.left + rect.width * 0.5)) * dpr;
    rp.y = -(clientY - (rect.top + rect.height * 0.5)) * dpr;
    rp.r = 12 * dpr;
    rp.a = 1.0;
    ensureLoop();
    if (!rafId) renderFrame();
  }

  const onPointerMove = (e) => {
    if (destroyed || paused || reducedQuery.matches || introActive) return;
    const rect = heroSection.getBoundingClientRect();
    ptrTargetX = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    ptrTargetY = -(((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1);
    ptrActiveTarget = 1;
    ensureLoop();
  };

  const onPointerLeave = () => { ptrActiveTarget = 0; };

  const onHeroClick = (e) => {
    if (introActive) { skipIntro(); return; }
    if (e.target.closest('a, button')) return;
    spawnRipple(e.clientX, e.clientY);
  };

  const onKeyDown = (e) => {
    if (introActive && freezeMs === null && (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter')) {
      e.preventDefault();
      skipIntro();
    }
  };

  const onVisibility = () => {
    pageHidden = document.hidden;
    if (pageHidden && rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
      lastTs = 0;
    } else if (!pageHidden) {
      ensureLoop();
    }
  };

  const onReduced = () => {
    if (reducedQuery.matches && introActive && freezeMs === null) finishIntro();
    if (reducedQuery.matches && rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    updateScroll();
    renderFrame();
    ensureLoop();
  };

  const io = new IntersectionObserver((entries) => {
    heroVisible = entries[0]?.isIntersecting ?? true;
    if (!heroVisible && rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
      lastTs = 0;
    } else if (heroVisible) {
      updateScroll();
      ensureLoop();
    }
  }, { threshold: 0 });
  io.observe(runway);

  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('scroll', updateScroll, { passive: true });
  heroSection.addEventListener('pointermove', onPointerMove, { passive: true });
  heroSection.addEventListener('pointerleave', onPointerLeave, { passive: true });
  heroSection.addEventListener('click', onHeroClick);
  window.addEventListener('keydown', onKeyDown);
  document.addEventListener('visibilitychange', onVisibility);
  reducedQuery.addEventListener('change', onReduced);

  if (reducedQuery.matches || (!shouldRunIntro && freezeMs === null)) {
    introActive = false;
    if (loaderEl) loaderEl.hidden = true;
    document.documentElement.dataset.phase = 'idle';
    document.documentElement.dataset.intro = 'idle';
    heroSection.style.setProperty('--hero-intro-opacity', '1');
    onPhase?.('idle', 1);
  } else {
    trackAssets();
  }

  resize();
  updateScroll();
  if (freezeMs === null) ensureLoop();

  return {
    setPaused(next) {
      if (destroyed) return;
      paused = next;
      if (paused && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
        lastTs = 0;
      }
      renderFrame();
      ensureLoop();
    },
    setTheme(theme) {
      if (destroyed) return;
      isLight = theme === 'light' ? 1 : 0;
      renderFrame();
    },
    renderNow: renderFrame,
    skipIntro,
    replayIntro,
    setScroll(v) {
      if (destroyed) return;
      scrollProgress = Math.max(0, Math.min(1, v));
      heroSection.style.setProperty('--hero-scroll', scrollProgress.toFixed(4));
      renderFrame();
    },
    getHoleCenter() {
      if (destroyed) return null;
      const rect = heroSection.getBoundingClientRect();
      if (rect.bottom < window.innerHeight * 0.18 || rect.top > window.innerHeight * 0.72) return null;
      return { x: rect.left + rect.width * 0.5, y: rect.top + rect.height * 0.5 };
    },
    getState() {
      const sorted = [...frameDurations].sort((a, b) => a - b);
      const p95 = sorted.length ? sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * 0.95))] : 0;
      const avg = sorted.length ? sorted.reduce((a, b) => a + b, 0) / sorted.length : 0;
      return {
        destroyed,
        introActive,
        introElapsed,
        paused,
        heroVisible,
        scrollProgress,
        orbitTime,
        width,
        height,
        dpr,
        avgMs: Number(avg.toFixed(2)),
        p95Ms: Number(p95.toFixed(2)),
        samples: sorted.length,
      };
    },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      if (rafId) { window.cancelAnimationFrame(rafId); rafId = 0; }
      if (assetTimer) { window.clearTimeout(assetTimer); assetTimer = 0; }
      io.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', updateScroll);
      heroSection.removeEventListener('pointermove', onPointerMove);
      heroSection.removeEventListener('pointerleave', onPointerLeave);
      heroSection.removeEventListener('click', onHeroClick);
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('visibilitychange', onVisibility);
      reducedQuery.removeEventListener('change', onReduced);
      gl.bindVertexArray(null);
      gl.deleteVertexArray(vao);
      gl.useProgram(null);
      gl.deleteProgram(program);
    },
  };
}
