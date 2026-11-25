import { useEffect, useRef } from "react";
import { useTheme } from "../provider/ThemeContext";
import { DOT_GRID_CONFIG as CFG } from "../constant/dotGrid";

// ---------------------------------------------------------------------------
// DotGridBackground — decorative, theme-aware dot grid behind the hero.
//
// React only mounts the wrapper/canvas; everything per-frame lives in a plain
// engine object (createEngine) so animation never triggers a re-render. The
// engine is fully torn down on unmount, which keeps it StrictMode-safe.
// ---------------------------------------------------------------------------

export default function DotGridBackground() {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const engineRef = useRef(null);
  const { theme } = useTheme();

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas && canvas.getContext ? canvas.getContext("2d") : null;
    if (!wrap || !ctx) {
      // No Canvas 2D — fall back to a static CSS dot pattern.
      wrap?.classList.add("dot-grid-fallback");
      return undefined;
    }
    const engine = createEngine(wrap, canvas, ctx);
    engineRef.current = engine;
    return () => {
      engine.destroy();
      engineRef.current = null;
    };
  }, []);

  // Declared after the setup effect, so on mount the engine already exists.
  useEffect(() => {
    engineRef.current?.setTheme(theme);
  }, [theme]);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="dot-grid pointer-events-none absolute inset-x-0 top-0 select-none overflow-hidden"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Engine
// ---------------------------------------------------------------------------

const TAU = Math.PI * 2;
const BUCKETS = 16; // alpha levels — dots are batched into one path per level
const COLOR_FADE_S = 0.45; // theme crossfade, matches the 420ms theme wash

function smoothstep(a, b, x) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

function parseColor(value, fallback) {
  const v = (value || "").trim();
  let m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(v);
  if (m) {
    let hex = m[1];
    if (hex.length === 3) hex = hex.replace(/./g, (c) => c + c);
    const n = parseInt(hex, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  m = /^rgba?\(([^)]+)\)$/i.exec(v);
  if (m) {
    const parts = m[1].split(/[\s,/]+/).map(Number);
    if (parts.length >= 3 && parts.slice(0, 3).every(Number.isFinite)) {
      return parts.slice(0, 3);
    }
  }
  return fallback;
}

function createEngine(wrap, canvas, ctx) {
  const I = CFG.interaction;
  const A = CFG.ambient;
  const F = CFG.falloff;
  const Q = CFG.quality;

  const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mqFine = window.matchMedia("(hover: hover) and (pointer: fine)");

  const s = {
    w: 0,
    h: 0,
    dpr: 1,
    pageTop: 0,
    mobile: false,
    degrade: 0,
    n: 0,
    // per-dot typed arrays (allocated in build)
    hx: null,
    hy: null,
    weight: null,
    pa: null,
    pb: null,
    ox: null,
    oy: null,
    inf: null,
    dx: null,
    dy: null,
    dr: null,
    baseIdx: null,
    accIdx: null,
    baseCnt: new Int32Array(BUCKETS),
    accCnt: new Int32Array(BUCKETS),
    // colours
    themeName: "light",
    colorsReady: false,
    colorT: 1,
    from: null,
    to: null,
    baseStyle: "",
    accentStyle: "",
    baseOp: 0,
    accentOp: 0,
    // pointer (client coords) + smoothed position in canvas space
    pointer: { cx: 0, cy: 0, active: false, snap: true, x: -1e4, y: -1e4, strength: 0 },
    // loop
    time: 0,
    lastDraw: 0,
    raf: 0,
    running: false,
    inView: true,
    pageVisible: !document.hidden,
    reduced: mqReduce.matches,
    interactive: mqFine.matches,
    costAvg: 0,
    costFrames: 0,
    resizeTimer: 0,
  };

  // ---- grid --------------------------------------------------------------

  function build() {
    const rect = wrap.getBoundingClientRect();
    s.w = rect.width;
    s.h = rect.height;
    s.pageTop = rect.top + window.scrollY;
    s.mobile = s.w < CFG.mobileBreakpoint;
    if (s.w < 1 || s.h < 1) {
      s.n = 0;
      return;
    }

    s.dpr = Math.min(window.devicePixelRatio || 1, s.mobile ? Q.mobileMaxDpr : Q.maxDpr);
    canvas.width = Math.round(s.w * s.dpr);
    canvas.height = Math.round(s.h * s.dpr);
    ctx.setTransform(s.dpr, 0, 0, s.dpr, 0, 0);

    let spacing = (s.mobile ? CFG.mobileSpacing : CFG.spacing) * (1 + 0.25 * s.degrade);
    const estimate = (s.w / spacing + 1) * (s.h / spacing + 1);
    if (estimate > Q.maxDots) spacing *= Math.sqrt(estimate / Q.maxDots);

    const cols = Math.floor(s.w / spacing) + 1;
    const rows = Math.floor(s.h / spacing) + 1;
    const offX = (s.w - (cols - 1) * spacing) / 2; // symmetric around page centre
    const offY = spacing / 2;
    const cap = cols * rows;

    s.hx = new Float32Array(cap);
    s.hy = new Float32Array(cap);
    s.weight = new Float32Array(cap);
    s.pa = new Float32Array(cap);
    s.pb = new Float32Array(cap);

    const cx = s.w / 2;
    let n = 0;
    for (let r = 0; r < rows; r++) {
      const y = offY + r * spacing;
      const vertical = 1 - smoothstep(F.fadeStart, 1, y / s.h);
      if (vertical <= 0.01) continue;
      for (let c = 0; c < cols; c++) {
        const x = offX + c * spacing;
        const d = Math.abs(x - cx) / F.contentHalfWidth;
        const content = 1 - F.contentDim * (1 - smoothstep(0.5, 1.15, d));
        s.hx[n] = x;
        s.hy[n] = y;
        s.weight[n] = vertical * content;
        // Two crossing low-frequency sine fields, phases cached per dot
        s.pa[n] = (x + y * 0.35) * A.scale;
        s.pb[n] = (x * 0.55 - y) * A.scale * 1.3;
        n++;
      }
    }

    s.n = n;
    s.ox = new Float32Array(n);
    s.oy = new Float32Array(n);
    s.inf = new Float32Array(n);
    s.dx = new Float32Array(n);
    s.dy = new Float32Array(n);
    s.dr = new Float32Array(n);
    s.baseIdx = new Int32Array(BUCKETS * n);
    s.accIdx = new Int32Array(BUCKETS * n);
  }

  // ---- colours -----------------------------------------------------------

  function readPalette(themeName) {
    // The ThemeProvider publishes tokens inline on an ancestor, so the
    // canvas' computed style is up to date by the time effects run.
    const cs = getComputedStyle(canvas);
    return {
      base: parseColor(cs.getPropertyValue(CFG.colors.base), [148, 163, 184]),
      accent: parseColor(cs.getPropertyValue(CFG.colors.accent), [67, 56, 202]),
      baseOp: CFG.baseOpacity[themeName] ?? CFG.baseOpacity.light,
      accentOp: I.accentOpacity[themeName] ?? I.accentOpacity.light,
    };
  }

  function applyColors(mix) {
    const { from, to } = s;
    const e = mix * mix * (3 - 2 * mix);
    const lerp = (a, b) => Math.round(a + (b - a) * e);
    s.baseStyle = `rgb(${lerp(from.base[0], to.base[0])},${lerp(from.base[1], to.base[1])},${lerp(from.base[2], to.base[2])})`;
    s.accentStyle = `rgb(${lerp(from.accent[0], to.accent[0])},${lerp(from.accent[1], to.accent[1])},${lerp(from.accent[2], to.accent[2])})`;
    s.baseOp = from.baseOp + (to.baseOp - from.baseOp) * e;
    s.accentOp = from.accentOp + (to.accentOp - from.accentOp) * e;
  }

  function setTheme(themeName) {
    s.themeName = themeName;
    const next = readPalette(themeName);
    if (!s.colorsReady || !s.running) {
      s.from = next;
      s.to = next;
      s.colorT = 1;
      s.colorsReady = true;
      applyColors(1);
      if (!s.running) drawStatic();
      return;
    }
    // Crossfade from whatever is on screen right now.
    s.from = {
      base: parseColor(s.baseStyle, next.base),
      accent: parseColor(s.accentStyle, next.accent),
      baseOp: s.baseOp,
      accentOp: s.accentOp,
    };
    s.to = next;
    s.colorT = 0;
  }

  // ---- render ------------------------------------------------------------

  function render(dt, animate) {
    if (!s.colorsReady) return;
    ctx.clearRect(0, 0, s.w, s.h);
    const n = s.n;
    if (!n) return;

    if (s.colorT < 1) {
      s.colorT = Math.min(1, s.colorT + dt / COLOR_FADE_S);
      applyColors(s.colorT);
    }

    // Pointer: ease strength in/out, follow position smoothly.
    const P = s.pointer;
    const wantPointer = animate && P.active && s.interactive && !s.mobile;
    P.strength += ((wantPointer ? 1 : 0) - P.strength) * (1 - Math.exp(-dt * I.fadeEase));
    const lx = P.cx;
    const ly = P.cy + window.scrollY - s.pageTop;
    if (P.snap) {
      P.x = lx;
      P.y = ly;
      P.snap = false;
    } else {
      const k = 1 - Math.exp(-dt * I.followEase);
      P.x += (lx - P.x) * k;
      P.y += (ly - P.y) * k;
    }

    const usePointer = P.strength > 0.002;
    const R = I.radius;
    const R2 = R * R;
    const maxD = I.maxDisplacement;
    const kSettle = animate ? 1 - Math.exp(-dt * I.settleEase) : 1;
    const t = s.time * A.speed;
    const amp = A.amplitude;
    const baseR = CFG.dotRadius;
    const glow = I.glow;
    const baseOp = s.baseOp * BUCKETS;
    const accOp = s.accentOp * BUCKETS;

    const { hx, hy, weight, pa, pb, ox, oy, inf, dx, dy, dr, baseIdx, accIdx, baseCnt, accCnt } = s;
    baseCnt.fill(0);
    accCnt.fill(0);

    for (let i = 0; i < n; i++) {
      const x = hx[i];
      const y = hy[i];

      let target = 0;
      let tx = 0;
      let ty = 0;
      if (usePointer) {
        const ddx = x - P.x;
        const ddy = y - P.y;
        const d2 = ddx * ddx + ddy * ddy;
        if (d2 < R2) {
          const d = Math.sqrt(d2) || 1;
          const f = 1 - d / R;
          const e = f * f * (3 - 2 * f) * P.strength;
          target = e;
          tx = (ddx / d) * maxD * e;
          ty = (ddy / d) * maxD * e;
        }
      }
      // Exponential approach → smooth light-up and natural return to rest.
      const li = (inf[i] += (target - inf[i]) * kSettle);
      ox[i] += (tx - ox[i]) * kSettle;
      oy[i] += (ty - oy[i]) * kSettle;

      const wave = animate ? 0.5 + 0.25 * (Math.sin(pa[i] + t) + Math.sin(pb[i] - t * 0.73)) : 0.5 + 0.25 * (Math.sin(pa[i]) + Math.sin(pb[i]));
      const level = weight[i] * (1 - amp + amp * wave);

      dx[i] = x + ox[i];
      dy[i] = y + oy[i];
      dr[i] = baseR * (0.85 + 0.3 * wave) * (1 + glow * li);

      const ab = level * baseOp;
      if (ab >= 0.5) {
        const b = ab >= BUCKETS ? BUCKETS - 1 : ab | 0;
        baseIdx[b * n + baseCnt[b]++] = i;
      }
      if (li > 0.01) {
        const aa = li * (0.4 + 0.6 * weight[i]) * accOp;
        if (aa >= 0.5) {
          const b = aa >= BUCKETS ? BUCKETS - 1 : aa | 0;
          accIdx[b * n + accCnt[b]++] = i;
        }
      }
    }

    drawBuckets(s.baseStyle, baseIdx, baseCnt, n);
    drawBuckets(s.accentStyle, accIdx, accCnt, n);
    ctx.globalAlpha = 1;
  }

  function drawBuckets(style, idx, cnt, n) {
    ctx.fillStyle = style;
    const { dx, dy, dr } = s;
    for (let b = 0; b < BUCKETS; b++) {
      const c = cnt[b];
      if (!c) continue;
      ctx.globalAlpha = (b + 0.5) / BUCKETS;
      ctx.beginPath();
      const start = b * n;
      for (let k = 0; k < c; k++) {
        const i = idx[start + k];
        const x = dx[i];
        const y = dy[i];
        const r = dr[i];
        ctx.moveTo(x + r, y);
        ctx.arc(x, y, r, 0, TAU);
      }
      ctx.fill();
    }
  }

  function drawStatic() {
    if (s.ox) {
      s.ox.fill(0);
      s.oy.fill(0);
      s.inf.fill(0);
    }
    s.pointer.strength = 0;
    render(0, false);
  }

  // ---- loop --------------------------------------------------------------

  function frame(now) {
    s.raf = requestAnimationFrame(frame);
    const minGap = s.mobile ? 1000 / Q.mobileFps - 2 : 0;
    if (s.lastDraw && now - s.lastDraw < minGap) return;
    const dt = s.lastDraw ? Math.min((now - s.lastDraw) / 1000, 0.05) : 1 / 60;
    s.lastDraw = now;
    s.time += dt;

    const t0 = performance.now();
    render(dt, true);
    monitor(performance.now() - t0);
  }

  // Coarsen the grid if drawing is consistently expensive on this device.
  function monitor(cost) {
    s.costAvg += (cost - s.costAvg) * 0.05;
    if (++s.costFrames < 120) return;
    if (s.costAvg > Q.slowFrameMs && s.degrade < Q.maxDegradeSteps) {
      s.degrade++;
      s.costFrames = 0;
      s.costAvg = 0;
      build();
    }
  }

  function shouldRun() {
    return !s.reduced && s.inView && s.pageVisible && s.n > 0;
  }

  function sync() {
    if (shouldRun()) {
      if (s.running) return;
      s.running = true;
      s.lastDraw = 0;
      s.raf = requestAnimationFrame(frame);
    } else {
      if (s.running) {
        cancelAnimationFrame(s.raf);
        s.running = false;
      }
      if (s.reduced) drawStatic();
    }
  }

  // ---- events ------------------------------------------------------------

  function onPointerMove(e) {
    if (e.pointerType === "touch") return;
    const P = s.pointer;
    P.cx = e.clientX;
    P.cy = e.clientY;
    if (!P.active) {
      P.active = true;
      // Re-entering after the light has fully faded: appear in place
      // instead of gliding in from where the cursor left.
      if (P.strength < 0.01) P.snap = true;
    }
  }
  function onPointerLeave() {
    s.pointer.active = false;
  }
  function onVisibility() {
    s.pageVisible = !document.hidden;
    sync();
  }
  function onReduceChange() {
    s.reduced = mqReduce.matches;
    sync();
  }
  function onFineChange() {
    s.interactive = mqFine.matches;
  }
  function onResize() {
    clearTimeout(s.resizeTimer);
    s.resizeTimer = setTimeout(() => {
      build();
      if (s.running) render(0, true);
      else drawStatic();
      sync();
    }, 150);
  }

  const io = new IntersectionObserver((entries) => {
    s.inView = entries[entries.length - 1].isIntersecting;
    sync();
  });
  const ro = new ResizeObserver(onResize);

  window.addEventListener("pointermove", onPointerMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", onPointerLeave);
  window.addEventListener("blur", onPointerLeave);
  document.addEventListener("visibilitychange", onVisibility);
  mqReduce.addEventListener("change", onReduceChange);
  mqFine.addEventListener("change", onFineChange);
  io.observe(wrap);
  ro.observe(wrap);

  build();
  sync();

  return {
    setTheme,
    destroy() {
      cancelAnimationFrame(s.raf);
      s.running = false;
      clearTimeout(s.resizeTimer);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("blur", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      mqReduce.removeEventListener("change", onReduceChange);
      mqFine.removeEventListener("change", onFineChange);
    },
  };
}
