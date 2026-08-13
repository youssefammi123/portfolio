'use strict';

/**
 * Animated neural / constellation background + code rain accents.
 * Gold-on-dark to match the portfolio theme.
 */
(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;

  const canvas = document.querySelector("[data-fx-bg]");
  if (!canvas) return;
  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  const isMobile = window.matchMedia("(max-width: 768px)").matches;
  const mouse = { x: null, y: null, active: false };
  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let nodes = [];
  let drops = [];
  let raf = 0;
  let running = true;

  const GOLD = "255, 193, 84";
  const CODE = ["{", "}", "()", "=>", "AI", "RAG", "LLM", "fn", "01", "<>", "[]", "&&", "||", "::", "λ", "Σ"];

  const resize = function () {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    spawn();
  };

  const spawn = function () {
    const count = isMobile ? 42 : 90;
    nodes = [];
    for (let i = 0; i < count; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.8 + 0.6,
        pulse: Math.random() * Math.PI * 2
      });
    }

    const dropCount = isMobile ? 10 : 22;
    drops = [];
    for (let i = 0; i < dropCount; i++) {
      drops.push({
        x: Math.random() * width,
        y: Math.random() * height,
        speed: 0.6 + Math.random() * 1.4,
        text: CODE[(Math.random() * CODE.length) | 0],
        alpha: 0.12 + Math.random() * 0.28
      });
    }
  };

  const draw = function () {
    if (!running) return;
    ctx.clearRect(0, 0, width, height);

    // soft vignette glow following cursor
    if (mouse.active) {
      const g = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 280);
      g.addColorStop(0, "rgba(" + GOLD + ",0.10)");
      g.addColorStop(0.45, "rgba(" + GOLD + ",0.03)");
      g.addColorStop(1, "rgba(" + GOLD + ",0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, height);
    }

    // code rain tokens
    ctx.font = "12px 'JetBrains Mono', Consolas, monospace";
    for (let i = 0; i < drops.length; i++) {
      const d = drops[i];
      d.y += d.speed;
      if (d.y > height + 20) {
        d.y = -20;
        d.x = Math.random() * width;
        d.text = CODE[(Math.random() * CODE.length) | 0];
      }
      ctx.fillStyle = "rgba(" + GOLD + "," + d.alpha + ")";
      ctx.fillText(d.text, d.x, d.y);
    }

    const linkDist = isMobile ? 110 : 150;

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx;
      a.y += a.vy;
      a.pulse += 0.02;
      if (a.x < 0 || a.x > width) a.vx *= -1;
      if (a.y < 0 || a.y > height) a.vy *= -1;

      if (mouse.active) {
        const dx = a.x - mouse.x;
        const dy = a.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 160) {
          a.x += dx * 0.008;
          a.y += dy * 0.008;
        }
      }

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < linkDist) {
          const alpha = (1 - dist / linkDist) * 0.28;
          ctx.strokeStyle = "rgba(" + GOLD + "," + alpha + ")";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      if (mouse.active) {
        const dx = a.x - mouse.x;
        const dy = a.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 180) {
          ctx.strokeStyle = "rgba(" + GOLD + "," + (1 - dist / 180) * 0.35 + ")";
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }

      const glow = 0.35 + Math.sin(a.pulse) * 0.2;
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(" + GOLD + "," + glow + ")";
      ctx.fill();
    }

    raf = requestAnimationFrame(draw);
  };

  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener("mousemove", function (e) {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.active = true;
  }, { passive: true });
  window.addEventListener("mouseleave", function () { mouse.active = false; });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      running = false;
      cancelAnimationFrame(raf);
    } else if (!running) {
      running = true;
      raf = requestAnimationFrame(draw);
    }
  });

  resize();
  raf = requestAnimationFrame(draw);
})();
