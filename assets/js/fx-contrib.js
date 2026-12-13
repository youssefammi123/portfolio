'use strict';

/**
 * GitLab activity heatmap — commits pushed per day on CDG Capital's GitLab
 * (push events of youssef.ammi, exported 2026-12-13) + project lanes.
 */
const GITLAB_ACTIVITY = {
  "2025-09-17": 1, "2025-09-26": 3, "2025-09-29": 3, "2025-10-03": 3, "2025-10-06": 39,
  "2025-10-07": 41, "2025-10-08": 15, "2025-10-09": 4, "2025-10-13": 17, "2025-10-15": 17,
  "2025-10-17": 14, "2025-10-20": 6, "2025-10-31": 1, "2025-11-03": 1, "2025-11-07": 2,
  "2025-11-10": 5, "2025-11-11": 6, "2025-11-19": 1, "2025-11-20": 10, "2025-11-24": 1,
  "2025-11-26": 10, "2025-12-03": 3, "2025-12-04": 1, "2025-12-05": 1, "2025-12-10": 146,
  "2025-12-11": 2, "2026-01-21": 3, "2026-01-23": 3, "2026-02-02": 3, "2026-02-03": 2,
  "2026-02-04": 1, "2026-02-11": 4, "2026-02-18": 1, "2026-02-19": 1, "2026-02-20": 1,
  "2026-02-21": 8, "2026-02-22": 7, "2026-02-23": 14, "2026-02-26": 6, "2026-02-27": 9,
  "2026-04-10": 2, "2026-04-20": 2, "2026-04-22": 1, "2026-06-01": 3, "2026-06-15": 1,
  "2026-07-17": 1, "2026-07-20": 8, "2026-07-27": 3, "2026-07-28": 1, "2026-09-23": 18,
  "2026-09-24": 1, "2026-09-25": 4, "2026-09-29": 5, "2026-10-01": 3, "2026-10-09": 1,
  "2026-11-13": 1, "2026-11-16": 1, "2026-11-19": 6, "2026-11-30": 1, "2026-12-01": 73,
  "2026-12-02": 133, "2026-12-03": 200, "2026-12-04": 134, "2026-12-07": 9, "2026-12-08": 159,
  "2026-12-10": 2, "2026-12-11": 86
};

const GITLAB_LANES = [
  { label: "Data Lake — presse & open data", from: "2025-09-17", to: "2026-02-27", project: "cdg-datalake" },
  { label: "Event Repository (Kafka)", from: "2025-11-19", to: "2025-12-11", project: "cdg-event-repo" },
  { label: "Assistant Juridique IA", from: "2026-02-03", to: "2026-12-11", project: "cdg-ai-juridique" },
  { label: "Assistant Contrat Juridique", from: "2026-04-10", to: "2026-12-10", project: "cdg-ai-contrats" },
  { label: "GitOps (K8s / ArgoCD)", from: "2026-07-17", to: "2026-12-10", project: "cdg-mlops" }
];

(function () {
  const grid = document.querySelector("[data-contrib]");
  if (!grid) return;
  const monthsEl = document.querySelector("[data-contrib-months]");
  const lanesEl = document.querySelector("[data-contrib-lanes]");

  const START = "2025-09-01"; // Monday
  const END = "2026-12-13";
  const DAY = 86400000;
  const MONTHS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];

  const parse = function (s) { const p = s.split("-").map(Number); return new Date(Date.UTC(p[0], p[1] - 1, p[2])); };
  const iso = function (d) { return d.toISOString().slice(0, 10); };
  const level = function (n) { return !n ? 0 : n <= 3 ? 1 : n <= 15 ? 2 : n <= 60 ? 3 : 4; };

  const start = parse(START);
  const end = parse(END);
  const totalDays = Math.round((end - start) / DAY) + 1;
  const weeks = Math.ceil(totalDays / 7);

  let built = false;

  const build = function () {
    grid.innerHTML = "";
    if (monthsEl) monthsEl.innerHTML = "";
    if (lanesEl) lanesEl.innerHTML = "";

    const box = grid.parentElement.clientWidth || 600;
    const gap = box < 520 ? 1 : box < 800 ? 2 : 3;
    const cell = Math.max(5, Math.min(14, Math.floor((box + gap) / weeks) - gap));
    const step = cell + gap;
    grid.style.setProperty("--cell", cell + "px");
    grid.style.setProperty("--gap", gap + "px");

    const frag = document.createDocumentFragment();
    for (let i = 0; i < weeks * 7; i++) {
      const s = document.createElement("span");
      if (i < totalDays) {
        const d = new Date(start.getTime() + i * DAY);
        const n = GITLAB_ACTIVITY[iso(d)] || 0;
        s.dataset.l = String(level(n));
        s.title = d.getUTCDate() + " " + MONTHS[d.getUTCMonth()] + " " + d.getUTCFullYear() + " — " + (n ? n + " commit" + (n > 1 ? "s" : "") : "aucun commit");
      } else {
        s.className = "is-empty";
      }
      s.style.setProperty("--i", String(Math.floor(i / 7)));
      frag.appendChild(s);
    }
    grid.appendChild(frag);

    const width = weeks * step - gap;
    const x = function (day) { return Math.floor(Math.round((parse(day) - start) / DAY) / 7) * step; };

    if (monthsEl) {
      monthsEl.style.width = width + "px";
      let lastRight = -Infinity;
      for (let m = 0; m < 16; m++) {
        const d = new Date(Date.UTC(2025, 8 + m, 1));
        if (d > end) break;
        const l = document.createElement("span");
        l.textContent = MONTHS[d.getUTCMonth()] + (d.getUTCMonth() === 0 || m === 0 ? " " + d.getUTCFullYear() : "");
        const left = x(iso(d));
        l.style.left = left + "px";
        monthsEl.appendChild(l);
        // drop labels that would collide with the previous one or overflow the grid
        const w = l.offsetWidth;
        if (left < lastRight + 6 || left + w > width) { l.remove(); continue; }
        lastRight = left + w;
      }
    }

    if (lanesEl) {
      lanesEl.style.width = width + "px";
      GITLAB_LANES.forEach(function (lane) {
        const li = document.createElement("li");
        const left = x(lane.from);
        const w = Math.max(x(lane.to) + cell - left, cell);
        const bar = document.createElement("button");
        bar.type = "button";
        bar.className = "contrib-lane";
        bar.style.left = left + "px";
        bar.style.width = w + "px";
        bar.title = "Ouvrir : " + lane.label;
        bar.addEventListener("click", function () {
          if (typeof openProjectModal === "function") openProjectModal(lane.project);
        });
        const label = document.createElement("span");
        label.className = "contrib-lane-label";
        label.textContent = lane.label;
        if (w < 170) {
          label.classList.add("is-outside");
          label.style.left = (left + w + 8) + "px";
          li.appendChild(bar);
          li.appendChild(label);
        } else {
          bar.appendChild(label);
          li.appendChild(bar);
        }
        lanesEl.appendChild(li);
      });
    }

    const scroller = grid.parentElement;
    if (scroller.scrollWidth > scroller.clientWidth) scroller.scrollLeft = scroller.scrollWidth;
  };

  // build once the About page is visible (it may be hidden behind the intro / another tab)
  const tryBuild = function () {
    if (grid.parentElement.clientWidth > 0) {
      build();
      built = true;
      return true;
    }
    return false;
  };

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const stats = document.querySelectorAll(".contrib-stats [data-count]");

  const countUp = function () {
    stats.forEach(function (el) {
      const target = Number(el.getAttribute("data-count"));
      if (reduce) { el.textContent = target.toLocaleString("fr-FR"); return; }
      const t0 = performance.now();
      const dur = 1400;
      const tick = function (t) {
        const p = Math.min(1, (t - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased).toLocaleString("fr-FR");
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  };

  const reveal = function () {
    if (!built && !tryBuild()) return false;
    if (reduce) { countUp(); return true; }
    grid.classList.add("is-animating");
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { grid.classList.remove("is-animating"); });
    });
    countUp();
    return true;
  };

  const section = grid.closest(".contrib");
  if ("IntersectionObserver" in window && section) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && !document.body.classList.contains("is-loading")) {
          if (reveal()) io.unobserve(section);
        }
      });
    }, { threshold: 0.25 });
    const arm = function () { io.observe(section); };
    // wait for the intro to finish before the one orchestrated reveal
    const waitIntro = setInterval(function () {
      if (!document.body.classList.contains("is-loading")) { clearInterval(waitIntro); arm(); }
    }, 200);
  } else {
    reveal();
  }

  let rt = 0;
  window.addEventListener("resize", function () {
    clearTimeout(rt);
    rt = setTimeout(function () { if (built) build(); }, 200);
  });
})();
