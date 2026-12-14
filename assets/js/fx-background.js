'use strict';

/**
 * "Horizon latent": an impossible night landscape drawn on one canvas.
 * A gold eclipse sinks behind backlit ridgelines of a terrain that does not
 * exist, tokens spiral into its accretion disk, and a tesseract (a 4D cube)
 * turns slowly in the sky.
 *
 * window.FX_BG = { still, time, sunX, horizon, sunR, tessX, tessY, tessS, dpr }
 * renders one frame with custom placement (used to render the LinkedIn banner).
 */
(function () {
  const canvas = document.querySelector("[data-fx-bg]");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const cfg = window.FX_BG || {};
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const still = !!cfg.still || reduceMotion;

  const INK = [11, 10, 15];
  const DUSK = [26, 19, 33];
  const GOLD = [255, 193, 84];
  const EMBER = [255, 122, 61];
  const ICE = [150, 205, 255];
  const rgba = function (c, a) { return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a + ")"; };
  const mix = function (a, b, k) { return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]; };
  const TILT = -0.16, TILT_C = Math.cos(TILT), TILT_S = Math.sin(TILT), TILT_RY = 0.24;
  const GLYPHS = ["RAG", "LLM", "λ", "Σ", "∇", "{ }", "attn", "</>", "01", "≈", "∞", "MCP"];

  let W = 0, H = 0, dpr = 1, mobile = false;
  let stars = [], tokens = [];
  let t = cfg.time || 0;
  let last = 0, raf = 0, running = true;
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

  // 4D cube: 16 vertices, 32 edges joining vertices that differ in one axis.
  const TV = [];
  for (let i = 0; i < 16; i++) TV.push([i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1, i & 8 ? 1 : -1]);
  const TE = [];
  for (let i = 0; i < 16; i++) for (let b = 0; b < 4; b++) { const j = i ^ (1 << b); if (i < j) TE.push([i, j]); }

  const rand = function (a, b) { return a + Math.random() * (b - a); };

  // Free space beside the page content: on wide screens the eclipse and the
  // tesseract move into the side margins so they are not hidden by the cards.
  let margin = 0;
  const measure = function () {
    const main = document.querySelector("main");
    if (!main || cfg.sunX) { margin = 0; return; }
    const r = main.getBoundingClientRect();
    margin = Math.min(r.left, W - r.right);
  };

  const geometry = function () {
    const wide = margin > 240;
    let R = Math.min(W, H) * (cfg.sunR || (mobile ? 0.2 : 0.15));
    if (wide) R = Math.min(R, margin * 0.4);
    const hy = H * (cfg.horizon || (mobile ? 0.6 : 0.63)) + mouse.y * 6;
    const sx = cfg.sunX ? W * cfg.sunX : wide ? W - margin / 2 : W * (mobile ? 0.5 : 0.74);
    return {
      R: R,
      hy: hy,
      sx: sx + mouse.x * 8,
      sy: hy - R * 0.72
    };
  };

  const resize = function () {
    W = window.innerWidth;
    H = window.innerHeight;
    mobile = W < 768;
    dpr = cfg.dpr || Math.min(window.devicePixelRatio || 1, W * H > 2200000 ? 1 : 1.5);
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    canvas.style.width = W + "px";
    canvas.style.height = H + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    measure();
    paintSky();

    stars = [];
    const n = Math.round(W * H / (mobile ? 9000 : 7000));
    for (let i = 0; i < n; i++) {
      stars.push({ x: Math.random() * W, y: Math.pow(Math.random(), 1.4) * H * 0.62, r: rand(0.3, 1.1), p: rand(0, 6.28), s: rand(0.4, 1.4) });
    }
    tokens = [];
    const m = mobile ? 16 : 30;
    for (let i = 0; i < m; i++) tokens.push(spawnToken(true));
    if (still) draw(0);
  };

  const spawnToken = function (anywhere) {
    return {
      a: rand(0, 6.28),
      r: anywhere ? rand(1.2, 3.4) : rand(3, 3.4),
      v: rand(0.18, 0.32),
      g: Math.random() < 0.45 ? GLYPHS[(Math.random() * GLYPHS.length) | 0] : null
    };
  };

  /* ---------- sky ---------- */
  // The sky gradients never move, so they live in the canvas' CSS background
  // instead of being repainted every frame.
  const paintSky = function () {
    const G = geometry();
    canvas.style.background =
      "radial-gradient(circle " + Math.round(Math.max(W, H) * 0.6) + "px at " + Math.round(G.sx) + "px " + Math.round(G.hy) + "px, " +
      rgba(EMBER, 0.13) + ", " + rgba(EMBER, 0.04) + " 40%, " + rgba(EMBER, 0) + " 100%), " +
      "linear-gradient(to bottom, " + rgba(INK, 1) + " 0px, " + rgba(DUSK, 1) + " " + Math.round(G.hy) + "px, " + rgba(INK, 1) + " " + Math.round(G.hy + (H - G.hy) * 0.35) + "px)";
  };

  const drawSky = function () {
    ctx.clearRect(0, 0, W, H);

    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const a = 0.25 + Math.sin(s.p + t * s.s) * 0.2;
      ctx.fillStyle = "rgba(255,240,215," + Math.max(0, a) + ")";
      ctx.fillRect(s.x + mouse.x * 3, s.y + mouse.y * 2, s.r, s.r);
    }
  };

  /* ---------- eclipse + accretion disk ---------- */
  const tokenPos = function (G, k) {
    const ex = Math.cos(k.a) * G.R * k.r, ey = Math.sin(k.a) * G.R * k.r * TILT_RY;
    return { x: G.sx + ex * TILT_C - ey * TILT_S, y: G.sy + ex * TILT_S + ey * TILT_C };
  };

  const drawTokens = function (G, front) {
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = (mobile ? 9 : 10) + "px 'JetBrains Mono', Consolas, monospace";
    for (let i = 0; i < tokens.length; i++) {
      const k = tokens[i];
      if ((Math.sin(k.a) > 0) !== front) continue;
      const p = tokenPos(G, k);
      const fade = Math.min(1, (k.r - 1.05) / 0.5) * Math.min(1, (3.4 - k.r) / 0.5);
      const a = Math.max(0, fade) * (front ? 0.75 : 0.35);
      const c = mix(GOLD, EMBER, Math.max(0, 1 - (k.r - 1) / 1.2));
      if (k.g) {
        ctx.fillStyle = rgba(c, a);
        ctx.fillText(k.g, p.x, p.y);
      } else {
        ctx.fillStyle = rgba(c, a);
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.3, 0, 6.283);
        ctx.fill();
      }
    }
  };

  const drawDisk = function (G, front) {
    const from = front ? 0 : Math.PI;
    const to = front ? Math.PI : Math.PI * 2;
    ctx.save();

    for (let i = 0; i < 6; i++) {
      const rx = G.R * (1.22 + i * 0.32);
      ctx.setLineDash(i === 0 ? [] : [2 + i * 3, 6 + i * 5]);
      ctx.lineDashOffset = -t * (22 - i * 2.5);
      ctx.strokeStyle = rgba(i < 2 ? [255, 214, 140] : GOLD, (front ? 0.8 : 0.28) * (1 - i / 7));
      ctx.lineWidth = i < 2 ? 1.5 : 1;
      ctx.beginPath();
      ctx.ellipse(G.sx, G.sy, rx, rx * TILT_RY, TILT, from, to);
      ctx.stroke();
      if (front && i === 0) {
        ctx.strokeStyle = rgba(GOLD, 0.16);
        ctx.lineWidth = 6;
        ctx.stroke();
      }
    }
    ctx.restore();
  };

  const drawSun = function (G) {
    const halo = ctx.createRadialGradient(G.sx, G.sy, G.R * 0.92, G.sx, G.sy, G.R * 3.4);
    halo.addColorStop(0, rgba(EMBER, 0.55));
    halo.addColorStop(0.08, rgba(GOLD, 0.3));
    halo.addColorStop(0.35, rgba(GOLD, 0.07));
    halo.addColorStop(1, rgba(GOLD, 0));
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(G.sx, G.sy, G.R * 3.4, 0, 6.283);
    ctx.fill();

    // corona filaments
    const rays = mobile ? 70 : 120;
    ctx.lineWidth = 0.7;
    ctx.strokeStyle = rgba(GOLD, 0.16);
    ctx.beginPath();
    for (let i = 0; i < rays; i++) {
      const ang = (i / rays) * 6.283 + t * 0.02;
      const len = 1.06 + 0.22 * (0.5 + 0.5 * Math.sin(i * 12.9898 + t * 0.6)) + 0.35 * Math.pow(0.5 + 0.5 * Math.sin(i * 4.1 - t * 0.25), 6);
      const ca = Math.cos(ang), sa = Math.sin(ang);
      ctx.moveTo(G.sx + ca * G.R * 1.02, G.sy + sa * G.R * 1.02);
      ctx.lineTo(G.sx + ca * G.R * len, G.sy + sa * G.R * len);
    }
    ctx.stroke();

    drawDisk(G, false);
    drawTokens(G, false);

    // the eclipse itself
    ctx.fillStyle = rgba(INK, 1);
    ctx.beginPath();
    ctx.arc(G.sx, G.sy, G.R, 0, 6.283);
    ctx.fill();
    const sheen = ctx.createRadialGradient(G.sx - G.R * 0.35, G.sy - G.R * 0.4, 0, G.sx, G.sy, G.R);
    sheen.addColorStop(0, "rgba(255,230,190,0.05)");
    sheen.addColorStop(1, "rgba(255,230,190,0)");
    ctx.fillStyle = sheen;
    ctx.fill();

    // rim glow: stacked strokes are far cheaper than shadowBlur
    const rim = [[10, 0.06], [5, 0.14], [2.6, 0.35], [1.4, 0.95]];
    for (let i = 0; i < rim.length; i++) {
      ctx.strokeStyle = rgba(i === 3 ? [255, 226, 160] : GOLD, rim[i][1]);
      ctx.lineWidth = rim[i][0];
      ctx.beginPath();
      ctx.arc(G.sx, G.sy, G.R, 0, 6.283);
      ctx.stroke();
    }

    drawDisk(G, true);
    drawTokens(G, true);
  };

  /* ---------- tesseract ---------- */
  const drawTesseract = function () {
    const s = Math.min(W, H) * (cfg.tessS || (mobile ? 0.07 : 0.062));
    const cx = (cfg.tessX ? W * cfg.tessX : margin > 240 ? margin / 2 : W * (mobile ? 0.78 : 0.2)) + mouse.x * 16;
    const cy = H * (cfg.tessY || (mobile ? 0.16 : 0.24)) + mouse.y * 12 + Math.sin(t * 0.5) * 6;
    const a1 = t * 0.23, a2 = t * 0.15, a3 = 0.6 + t * 0.07;
    const P = [];
    for (let i = 0; i < 16; i++) {
      let x = TV[i][0], y = TV[i][1], z = TV[i][2], w = TV[i][3];
      let c = Math.cos(a1), sn = Math.sin(a1);
      let nx = x * c - w * sn; w = x * sn + w * c; x = nx;
      c = Math.cos(a2); sn = Math.sin(a2);
      let ny = y * c - z * sn; z = y * sn + z * c; y = ny;
      c = Math.cos(a3); sn = Math.sin(a3);
      nx = x * c - z * sn; z = x * sn + z * c; x = nx;
      const k4 = 2.2 / (3.4 - w);
      x *= k4; y *= k4; z *= k4;
      const k3 = 5 / (5 - z);
      P.push({ x: cx + x * k3 * s, y: cy + y * k3 * s, z: z, w: w });
    }
    ctx.lineWidth = 0.9;
    for (let e = 0; e < TE.length; e++) {
      const p = P[TE[e][0]], q = P[TE[e][1]];
      const inner = p.w < 0 && q.w < 0;
      const depth = 0.55 + 0.45 * Math.tanh((p.z + q.z) * 0.25);
      ctx.strokeStyle = rgba(inner ? ICE : GOLD, (inner ? 0.32 : 0.5) * depth);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(q.x, q.y);
      ctx.stroke();
    }
    for (let i = 0; i < 16; i++) {
      ctx.fillStyle = rgba(P[i].w < 0 ? ICE : GOLD, 0.75);
      ctx.beginPath();
      ctx.arc(P[i].x, P[i].y, 1.5, 0, 6.283);
      ctx.fill();
    }
  };

  /* ---------- terrain ---------- */
  const drawTerrain = function (G) {
    const rows = Math.round((mobile ? 24 : 36) * (lowQ ? 0.7 : 1));
    const zFar = 24, zNear = 1.15;
    const K = (H * 1.04 - G.hy) * zNear;
    const step = (mobile ? 12 : 9) * (lowQ ? 1.6 : 1);
    const valleyW = W * (mobile ? 0.22 : 0.15);
    for (let i = 0; i < rows; i++) {
      const f = i / (rows - 1);
      const zOf = function (k) { return zFar - (zFar - zNear) * Math.pow(k / (rows - 1), 0.85); };
      const z = zOf(i);
      const sc = K / z;
      const base = G.hy + sc;
      const far = 1 - f;

      ctx.beginPath();
      for (let x = -step; x <= W + step; x += step) {
        const wx = (x - W / 2) / sc + mouse.x * 0.35;
        let n = Math.sin(wx * 0.55 + z * 0.5 + t * 0.12) * 0.5
          + Math.sin(wx * 1.35 - z * 0.85 + t * 0.19) * 0.28
          + Math.sin(wx * 3.1 + z * 1.6 - t * 0.27) * 0.12;
        n = (n + 0.95) * (0.42 + Math.min(1.6, Math.pow(Math.abs(wx) * 0.12, 1.4)));
        const gap = 1 - 0.75 * Math.exp(-Math.pow((x - G.sx) / valleyW, 2)) * far;
        const y = base - n * gap * sc * 0.75;
        if (x === -step) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      // Rows are painted far to near, so covering down to this row's base hides every farther line.
      const floor = i === rows - 1 ? H + 2 : G.hy + K / zOf(i + 1) + 2;
      ctx.lineTo(W + step, floor);
      ctx.lineTo(-step, floor);
      ctx.closePath();
      ctx.fillStyle = rgba(mix(DUSK, INK, Math.min(1, f * 1.6)), 1);
      ctx.fill();

      const lit = 0.16 + 0.7 * Math.pow(far, 1.2);
      const g = ctx.createLinearGradient(0, 0, W, 0);
      const sxn = Math.min(0.98, Math.max(0.02, G.sx / W));
      const spread = (mobile ? 0.42 : 0.3) * (0.6 + f);
      g.addColorStop(0, rgba(GOLD, lit * 0.22));
      g.addColorStop(Math.max(0, sxn - spread), rgba(GOLD, lit * 0.35));
      g.addColorStop(sxn, rgba(mix(GOLD, EMBER, far * 0.5), lit));
      g.addColorStop(Math.min(1, sxn + spread), rgba(GOLD, lit * 0.35));
      g.addColorStop(1, rgba(GOLD, lit * 0.22));
      ctx.strokeStyle = g;
      ctx.lineWidth = 0.6 + f * 0.8;
      ctx.stroke();
    }
  };

  const draw = function (dt) {
    t += dt;
    mouse.x += (mouse.tx - mouse.x) * 0.04;
    mouse.y += (mouse.ty - mouse.y) * 0.04;
    for (let i = 0; i < tokens.length; i++) {
      const k = tokens[i];
      k.a += k.v * dt / Math.max(0.6, k.r * 0.6);
      k.r -= 0.05 * dt;
      if (k.r < 1.05) tokens[i] = spawnToken(false);
    }
    const G = geometry();
    drawSky();
    drawTesseract();
    drawSun(G);
    drawTerrain(G);
  };

  // Adaptive quality: if the first frames are slow (no GPU canvas), draw a
  // lighter terrain at a lower frame rate.
  let lowQ = false, probe = 0, probeMs = 0;
  const loop = function (now) {
    if (!running) return;
    raf = requestAnimationFrame(loop);
    if (now - last < (lowQ ? 45 : 22)) return;
    const dt = last ? Math.min(0.06, (now - last) / 1000) : 0;
    last = now;
    const t0 = performance.now();
    draw(dt);
    if (!lowQ && probe < 30) {
      probeMs += performance.now() - t0;
      if (++probe === 30 && probeMs / 30 > 18) lowQ = true;
    }
  };

  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener("load", measure);
  resize();
  if (still) return;

  window.addEventListener("mousemove", function (e) {
    mouse.tx = e.clientX / W * 2 - 1;
    mouse.ty = e.clientY / H * 2 - 1;
  }, { passive: true });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      running = false;
      cancelAnimationFrame(raf);
    } else if (!running) {
      running = true;
      last = 0;
      raf = requestAnimationFrame(loop);
    }
  });
  raf = requestAnimationFrame(loop);
})();
