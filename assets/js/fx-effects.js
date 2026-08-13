'use strict';

/**
 * Page polish: magnetic project cards, cursor glow, GSAP staggers when available.
 */
(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;

  // floating cursor spotlight
  const spot = document.createElement("div");
  spot.className = "fx-cursor-spot";
  spot.setAttribute("aria-hidden", "true");
  document.body.appendChild(spot);

  let sx = window.innerWidth / 2;
  let sy = window.innerHeight / 2;
  let tx = sx;
  let ty = sy;

  window.addEventListener("pointermove", function (e) {
    tx = e.clientX;
    ty = e.clientY;
    spot.classList.add("is-on");
  }, { passive: true });

  window.addEventListener("pointerleave", function () {
    spot.classList.remove("is-on");
  });

  const tickSpot = function () {
    sx += (tx - sx) * 0.12;
    sy += (ty - sy) * 0.12;
    spot.style.transform = "translate(" + (sx - 140) + "px," + (sy - 140) + "px)";
    requestAnimationFrame(tickSpot);
  };
  requestAnimationFrame(tickSpot);

  // magnetic tilt on project cards
  const cards = document.querySelectorAll(".project-item > a");
  cards.forEach(function (card) {
    card.addEventListener("pointermove", function (e) {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform =
        "perspective(800px) rotateY(" + (x * 8) + "deg) rotateX(" + (-y * 8) + "deg) translateY(-6px)";
    });
    card.addEventListener("pointerleave", function () {
      card.style.transform = "";
    });
  });

  // GSAP enhancements if loaded
  const waitGsap = function (cb) {
    if (window.gsap) return cb(window.gsap);
    let tries = 0;
    const id = setInterval(function () {
      tries += 1;
      if (window.gsap) {
        clearInterval(id);
        cb(window.gsap);
      } else if (tries > 40) {
        clearInterval(id);
      }
    }, 50);
  };

  waitGsap(function (gsap) {
    // nav underline pulse on click
    document.querySelectorAll("[data-nav-link]").forEach(function (link) {
      link.addEventListener("click", function () {
        gsap.fromTo(link, { scale: 0.94 }, { scale: 1, duration: 0.35, ease: "back.out(2)" });
      });
    });

    // sidebar avatar subtle float
    const avatar = document.querySelector(".avatar-box img");
    if (avatar) {
      gsap.to(avatar, {
        y: -4,
        duration: 2.4,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut"
      });
    }
  });
})();
