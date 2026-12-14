'use strict';

/**
 * Cursor: a small eclipse that echoes the background. A gold dot sits exactly
 * on the pointer; a ring with a tilted orbit follows with a little lag, grows
 * over anything clickable and pulses on click. Mouse and trackpad only.
 */
(function () {
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!fine || reduceMotion) return;

  const dot = document.createElement("div");
  dot.className = "cx-dot";
  const ring = document.createElement("div");
  ring.className = "cx-ring";
  ring.innerHTML =
    '<svg viewBox="-30 -30 60 60" aria-hidden="true">' +
    '<circle class="cx-rim" r="12"/>' +
    '<ellipse class="cx-orbit" rx="24" ry="6" transform="rotate(-14)"/>' +
    "</svg>";
  [dot, ring].forEach(function (el) {
    el.setAttribute("aria-hidden", "true");
    document.body.appendChild(el);
  });
  document.documentElement.classList.add("has-cx");

  const HOT = "a, button, [role='button'], [data-nav-link], label, select, summary, .project-item, .blog-post-item, .cv-eye, .tech-ball";
  const TEXT = "input:not([type='button']):not([type='submit']):not([type='checkbox']):not([type='radio']), textarea, [contenteditable='true'], .term-input";

  let x = -100, y = -100, rx = -100, ry = -100;
  let visible = false;

  const show = function (on) {
    if (on === visible) return;
    visible = on;
    dot.classList.toggle("is-on", on);
    ring.classList.toggle("is-on", on);
  };

  window.addEventListener("pointermove", function (e) {
    if (e.pointerType && e.pointerType !== "mouse") return;
    x = e.clientX;
    y = e.clientY;
    if (!visible) { rx = x; ry = y; }
    show(true);
    const target = e.target instanceof Element ? e.target : null;
    const typing = !!(target && target.closest(TEXT));
    ring.classList.toggle("is-hot", !typing && !!(target && target.closest(HOT)));
    dot.classList.toggle("is-text", typing);
    ring.classList.toggle("is-text", typing);
  }, { passive: true });

  document.addEventListener("pointerleave", function () { show(false); });
  // an iframe (the CV viewer) swallows pointer events, so hand over to its own cursor
  document.addEventListener("pointerout", function (e) {
    if (e.relatedTarget && e.relatedTarget.tagName === "IFRAME") show(false);
  });
  window.addEventListener("blur", function () { show(false); });
  window.addEventListener("pointerdown", function () { ring.classList.add("is-down"); }, { passive: true });
  window.addEventListener("pointerup", function () {
    ring.classList.remove("is-down");
    ring.classList.remove("is-click");
    void ring.offsetWidth;
    ring.classList.add("is-click");
  }, { passive: true });

  let last = 0;
  const tick = function (now) {
    const dt = last ? Math.min(0.1, (now - last) / 1000) : 0.016;
    last = now;
    const k = 1 - Math.exp(-dt * 38);
    rx += (x - rx) * k;
    ry += (y - ry) * k;
    dot.style.transform = "translate3d(" + x + "px," + y + "px,0)";
    ring.style.transform = "translate3d(" + rx + "px," + ry + "px,0)";
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();
