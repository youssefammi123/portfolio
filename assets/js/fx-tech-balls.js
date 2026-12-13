'use strict';

/**
 * Floating tech logo balls — subtle, fluid, inspired by 3D Ball canvas.
 */
(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;

  const layer = document.querySelector("[data-tech-balls]");
  if (!layer) return;

  const isMobile = window.matchMedia("(max-width: 768px)").matches;
  const TECH = [
    { name: "React", src: "./assets/images/tech/reactjs.png" },
    { name: "TypeScript", src: "./assets/images/tech/typescript.png" },
    { name: "Docker", src: "./assets/images/tech/docker.png" },
    { name: "Git", src: "./assets/images/tech/git.png" },
    { name: "Node.js", src: "./assets/images/tech/nodejs.png" },
    { name: "MongoDB", src: "./assets/images/tech/mongodb.png" },
    { name: "Python", src: "./assets/images/tech/python.svg" },
    { name: "Kubernetes", src: "./assets/images/tech/kubernetes.svg" },
    { name: "Jenkins", src: "./assets/images/tech/jenkins.svg" },
    { name: "Argo CD", src: "./assets/images/tech/argo.svg" },
    { name: "Kafka", src: "./assets/images/tech/apachekafka.svg", invert: true },
    { name: "Spark", src: "./assets/images/tech/apachespark.svg" },
    { name: "Airflow", src: "./assets/images/tech/apacheairflow.svg" },
    { name: "PostgreSQL", src: "./assets/images/tech/postgresql.svg" },
    { name: "Redis", src: "./assets/images/tech/redis.svg" },
    { name: "FastAPI", src: "./assets/images/tech/fastapi.svg" },
    { name: "Next.js", src: "./assets/images/tech/nextdotjs.svg", invert: true },
    { name: "Grafana", src: "./assets/images/tech/grafana.svg" },
    { name: "Keycloak", src: "./assets/images/tech/keycloak.svg" },
    { name: "n8n", src: "./assets/images/tech/n8n.svg" },
    { name: "JavaScript", src: "./assets/images/tech/javascript.png" },
    { name: "Hugging Face", src: "./assets/images/tech/huggingface.svg" },
    { name: "AWS", src: "./assets/images/tech/amazonaws.svg", invert: true },
    { name: "Three.js", src: "./assets/images/tech/threejs.svg", invert: true },
    { name: "Tailwind", src: "./assets/images/tech/tailwind.png" }
  ];

  const count = isMobile ? 8 : 16;
  const balls = [];
  let width = window.innerWidth;
  let height = window.innerHeight;
  let running = true;
  let raf = 0;

  // shuffle and pick
  const pool = TECH.slice().sort(function () { return Math.random() - 0.5; }).slice(0, count);

  pool.forEach(function (tech, index) {
    const el = document.createElement("div");
    el.className = "tech-ball" + (tech.invert ? " is-invert" : "");
    el.title = tech.name;
    el.setAttribute("aria-hidden", "true");

    const size = isMobile
      ? 34 + Math.random() * 14
      : 42 + Math.random() * 22;

    const img = document.createElement("img");
    img.src = tech.src;
    img.alt = "";
    img.draggable = false;
    img.loading = "lazy";
    el.appendChild(img);
    layer.appendChild(el);

    const ball = {
      el: el,
      x: Math.random() * (width - size),
      y: Math.random() * (height - size),
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      size: size,
      rot: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 0.12,
      phase: Math.random() * Math.PI * 2,
      amp: 0.15 + Math.random() * 0.2
    };

    // ensure non-zero velocity
    if (Math.abs(ball.vx) < 0.08) ball.vx = 0.12 * (index % 2 === 0 ? 1 : -1);
    if (Math.abs(ball.vy) < 0.08) ball.vy = 0.1 * (index % 3 === 0 ? 1 : -1);

    el.style.width = size + "px";
    el.style.height = size + "px";
    balls.push(ball);
  });

  const softBounce = function (ball) {
    if (ball.x <= 0) { ball.x = 0; ball.vx = Math.abs(ball.vx); }
    if (ball.y <= 0) { ball.y = 0; ball.vy = Math.abs(ball.vy); }
    if (ball.x >= width - ball.size) { ball.x = width - ball.size; ball.vx = -Math.abs(ball.vx); }
    if (ball.y >= height - ball.size) { ball.y = height - ball.size; ball.vy = -Math.abs(ball.vy); }
  };

  const tick = function (t) {
    if (!running) return;
    const time = t * 0.001;

    for (let i = 0; i < balls.length; i++) {
      const b = balls[i];
      // gentle sine drift on top of linear motion
      b.x += b.vx + Math.sin(time * 0.4 + b.phase) * b.amp * 0.15;
      b.y += b.vy + Math.cos(time * 0.35 + b.phase) * b.amp * 0.15;
      b.rot += b.rotSpeed;
      softBounce(b);

      b.el.style.transform =
        "translate3d(" + b.x.toFixed(2) + "px," + b.y.toFixed(2) + "px,0) rotate(" + b.rot.toFixed(2) + "deg)";
    }

    raf = requestAnimationFrame(tick);
  };

  window.addEventListener("resize", function () {
    width = window.innerWidth;
    height = window.innerHeight;
    balls.forEach(function (b) {
      softBounce(b);
    });
  }, { passive: true });

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      running = false;
      cancelAnimationFrame(raf);
    } else if (!running) {
      running = true;
      raf = requestAnimationFrame(tick);
    }
  });

  // wait until intro finishes a bit so balls fade in with site
  const start = function () {
    layer.classList.add("is-ready");
    raf = requestAnimationFrame(tick);
  };

  if (document.body.classList.contains("is-loading")) {
    window.setTimeout(start, 2800);
  } else {
    start();
  }
})();
