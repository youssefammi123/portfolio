'use strict';

/**
 * Interactive terminal — visitors explore the portfolio with commands.
 * Open with the >_ button, Ctrl+K, or the "Ouvrir le terminal" button.
 */
(function () {
  const PROMPT_USER = "visiteur";
  const PROMPT_HOST = "youssef-portfolio";

  const CV_FR = "./assets/cv/CV_Youssef_Ammi_FR.pdf";
  const CV_EN = "./assets/cv/CV_Youssef_Ammi_EN.pdf";
  const EMAIL = "youssef.ammi23@ump.ac.ma";
  const LINKEDIN = "https://www.linkedin.com/in/youssef-am/";

  const ALIASES = {
    contrat: "cdg-ai-contrats", contrats: "cdg-ai-contrats", "assistant-contrat": "cdg-ai-contrats",
    juridique: "cdg-ai-juridique", "legal-ai": "cdg-ai-juridique", chatbot: "cdg-ai-juridique",
    datalake: "cdg-datalake", "data-lake": "cdg-datalake", airflow: "cdg-datalake",
    kafka: "cdg-event-repo", java: "cdg-event-repo", "event-repo": "cdg-event-repo", "event-repository": "cdg-event-repo",
    gitops: "cdg-mlops", mlops: "cdg-mlops", k8s: "cdg-mlops", kubernetes: "cdg-mlops",
    sofra: "sofra", menu: "sofra", "menu-3d": "sofra", "3d": "sofra",
    safran: "safran-rag", "nlp-cv": "nlp-cv", cv: "nlp-cv", aws: "aws-ms", azure: "azure-de",
    "temps-reel": "kafka-rt", grafana: "kafka-rt", idscc: "cdg-idscc"
  };

  const projectIds = function () {
    return (typeof PROJECTS === "object" && PROJECTS) ? Object.keys(PROJECTS) : [];
  };

  const resolveProject = function (arg) {
    if (!arg) return null;
    const key = arg.toLowerCase().replace(/\/$/, "");
    if (projectIds().indexOf(key) !== -1) return key;
    if (ALIASES[key]) return ALIASES[key];
    const hit = projectIds().find(function (id) { return id.indexOf(key) !== -1; });
    return hit || null;
  };

  // ---------- DOM ----------
  const launcher = document.createElement("button");
  launcher.type = "button";
  launcher.className = "term-launcher";
  launcher.setAttribute("aria-label", "Ouvrir le terminal (Ctrl+K)");
  launcher.innerHTML = "<span>&gt;_</span>";

  const panel = document.createElement("section");
  panel.className = "term";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "Terminal interactif");
  panel.hidden = true;
  panel.innerHTML =
    '<div class="term-bar">' +
      '<button type="button" class="term-dot term-dot-r" data-term-close aria-label="Fermer le terminal"></button>' +
      '<span class="term-dot term-dot-y"></span>' +
      '<button type="button" class="term-dot term-dot-g" data-term-max aria-label="Agrandir le terminal"></button>' +
      '<p class="term-title">' + PROMPT_USER + '@' + PROMPT_HOST + ': ~</p>' +
    '</div>' +
    '<div class="term-body" data-term-body>' +
      '<div class="term-out" data-term-out aria-live="polite"></div>' +
      '<form class="term-input-row" data-term-form autocomplete="off">' +
        '<label class="term-prompt" for="term-input">' + PROMPT_USER + '@' + PROMPT_HOST + ':~$</label>' +
        '<input id="term-input" class="term-input" data-term-input spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Commande">' +
      '</form>' +
    '</div>';

  document.body.appendChild(launcher);
  document.body.appendChild(panel);

  const out = panel.querySelector("[data-term-out]");
  const body = panel.querySelector("[data-term-body]");
  const form = panel.querySelector("[data-term-form]");
  const input = panel.querySelector("[data-term-input]");

  const esc = function (s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  };

  const print = function (html, cls) {
    const div = document.createElement("div");
    div.className = "term-line" + (cls ? " " + cls : "");
    div.innerHTML = html;
    out.appendChild(div);
    body.scrollTop = body.scrollHeight;
    return div;
  };

  const printLines = function (lines) {
    lines.forEach(function (l) { print(l); });
  };

  const echoCmd = function (cmd) {
    print('<span class="term-prompt">' + PROMPT_USER + '@' + PROMPT_HOST + ':~$</span> ' + esc(cmd));
  };

  const link = function (href, label, newTab) {
    return '<a href="' + esc(href) + '"' + (newTab ? ' target="_blank" rel="noopener noreferrer"' : "") + '>' + esc(label) + "</a>";
  };

  const bar = function (n, max, width) {
    const len = Math.max(1, Math.round((n / max) * width));
    return '<span class="term-bar-fill">' + "█".repeat(len) + "</span>";
  };

  // ---------- commands ----------
  const COMMANDS = {
    help: {
      desc: "liste des commandes",
      run: function () {
        const rows = Object.keys(COMMANDS).filter(function (k) { return !COMMANDS[k].hidden; }).map(function (k) {
          return '  <span class="term-k">' + k.padEnd(12) + "</span>" + esc(COMMANDS[k].desc);
        });
        printLines(['<span class="term-muted">Commandes disponibles :</span>'].concat(rows).concat([
          '<span class="term-muted">Astuces : Tab complète, ↑ ↓ pour l\'historique, Échap pour fermer.</span>'
        ]));
      }
    },
    whoami: {
      desc: "qui suis-je",
      run: function () {
        printLines([
          '<span class="term-hl">Youssef Ammi</span> — Ingénieur IA &amp; Data Scientist',
          "CDG Capital, Casablanca · depuis septembre 2025",
          "IA juridique, LLM / RAG, pipelines de données, Kafka, GitOps."
        ]);
      }
    },
    neofetch: {
      desc: "fiche système (version dev)",
      run: function () {
        const art = [
          " __   __  _    ",
          " \\ \\ / / / \\   ",
          "  \\ V / / _ \\  ",
          "   | | / ___ \\ ",
          "   |_|/_/   \\_\\",
          "               "
        ];
        const info = [
          '<span class="term-hl">youssef</span>@<span class="term-hl">cdg-capital</span>',
          "-------------------------",
          '<span class="term-k">Rôle</span>     Ingénieur IA &amp; Data Scientist',
          '<span class="term-k">Lieu</span>     Casablanca, Maroc',
          '<span class="term-k">Uptime</span>   15 mois chez CDG Capital',
          '<span class="term-k">Commits</span>  1 360 sur 15 dépôts GitLab',
          '<span class="term-k">Shell</span>    Python · TypeScript · Java 17',
          '<span class="term-k">IA</span>       OpenAI Agents · Qwen3 · Mistral · RAG · MCP',
          '<span class="term-k">Infra</span>    Kubernetes · ArgoCD · Kafka · Airflow'
        ];
        if (body.clientWidth < 520) { printLines(info); return; }
        const lines = [];
        for (let i = 0; i < Math.max(art.length, info.length); i++) {
          lines.push('<span class="term-art">' + esc(art[i] || "               ") + "</span>  " + (info[i] || ""));
        }
        printLines(lines);
      }
    },
    projects: {
      desc: "liste des projets (puis : open <nom>)",
      run: function () {
        const lines = ['<span class="term-muted">~/projects</span>'];
        projectIds().forEach(function (id) {
          lines.push('  <span class="term-dir">' + id.padEnd(18) + "</span>" + esc(PROJECTS[id].title));
        });
        lines.push('<span class="term-muted">Ex. : open sofra · open contrat · open kafka</span>');
        printLines(lines);
      }
    },
    ls: {
      desc: "contenu du dossier",
      run: function (args) {
        if (args[0] && /projects/.test(args[0])) return COMMANDS.projects.run([]);
        print('<span class="term-dir">projects/</span>  <span class="term-dir">experience/</span>  cv_fr.pdf  cv_en.pdf  skills.txt  contact.txt');
      }
    },
    open: {
      desc: "ouvre un projet  (open sofra)",
      run: function (args) {
        const id = resolveProject(args.join("-"));
        if (!id) {
          print("open : projet introuvable. Tapez <span class=\"term-k\">projects</span> pour la liste.", "term-err");
          return;
        }
        print("Ouverture de <span class=\"term-dir\">" + esc(id) + "</span>…", "term-muted");
        setTimeout(function () {
          close(false);
          if (typeof openProjectModal === "function") openProjectModal(id);
        }, 250);
      }
    },
    cat: {
      desc: "lit un fichier  (cat skills.txt)",
      run: function (args) {
        const f = (args[0] || "").toLowerCase();
        if (f === "skills.txt") return COMMANDS.skills.run([]);
        if (f === "contact.txt") return COMMANDS.contact.run([]);
        if (/cv/.test(f)) return COMMANDS.cv.run(/en/.test(f) ? ["en"] : []);
        print("cat : " + esc(f || "?") + " : fichier introuvable", "term-err");
      }
    },
    skills: {
      desc: "compétences par domaine",
      run: function () {
        printLines([
          '<span class="term-k">IA / LLM   </span> OpenAI Agents SDK, Qwen3, Mistral, Ollama, RAG, MCP, LangChain, OCR',
          '<span class="term-k">Backend    </span> Python, FastAPI, SQLAlchemy, Java 17, Spring Boot, Spring Batch',
          '<span class="term-k">Frontend   </span> TypeScript, React, Vite, Next.js, Tailwind, Three.js',
          '<span class="term-k">Data       </span> Airflow, Kafka, Avro, Spark, Presto, Elastic, pandas',
          '<span class="term-k">DevOps     </span> Docker, Kubernetes, Kustomize, ArgoCD, Jenkins, Harbor',
          '<span class="term-k">Bases      </span> PostgreSQL + pgvector, Redis, Oracle, MongoDB'
        ]);
      }
    },
    stack: { desc: "alias de skills", hidden: true, run: function () { COMMANDS.skills.run([]); } },
    experience: {
      desc: "parcours professionnel",
      run: function () {
        printLines([
          '<span class="term-hl">2025 → auj.</span>  Ingénieur IA — CDG Capital, Casablanca',
          '<span class="term-hl">2025      </span>  Stagiaire data science — Safran Engineering Services',
          '<span class="term-hl">2024–2025 </span>  Stagiaire NLP — 3D Smart Factory',
          '<span class="term-hl">2023–2025 </span>  Cycle ingénieur Data Science &amp; Cloud — ENSA Oujda'
        ]);
      }
    },
    gitlog: {
      desc: "mes commits GitLab par projet",
      run: function () {
        const rows = [
          ["contract-assistant", 832],
          ["gitops", 292],
          ["data-lake", 146],
          ["legal-ai", 70],
          ["event-repository", 19]
        ];
        const max = rows[0][1];
        const lines = ['<span class="term-muted">$ git shortlog -s --author="youssef"</span>'];
        rows.forEach(function (r) {
          lines.push('  <span class="term-num">' + String(r[1]).padStart(4) + "</span>  " + esc(r[0]).padEnd(30) + " " + bar(r[1], max, 26));
        });
        lines.push('  <span class="term-num">≈1360</span> total · 15 dépôts · 25 merge requests');
        printLines(lines);
      }
    },
    "git": { hidden: true, desc: "", run: function (args) {
      if (args[0] === "log" || args[0] === "shortlog") return COMMANDS.gitlog.run([]);
      if (args[0] === "status") return print("On branch main — your career is up to date with 'origin/ambition'.");
      print("git : essayez <span class=\"term-k\">git log</span>", "term-muted");
    } },
    contact: {
      desc: "me contacter",
      run: function () {
        printLines([
          '<span class="term-k">email   </span> ' + link("mailto:" + EMAIL, EMAIL),
          '<span class="term-k">tel     </span> ' + link("tel:+212650253283", "+212 6 50 25 32 83"),
          '<span class="term-k">linkedin</span> ' + link(LINKEDIN, "linkedin.com/in/youssef-am", true),
          '<span class="term-k">ville   </span> Casablanca, Maroc'
        ]);
      }
    },
    cv: {
      desc: "ouvre mon CV  (cv en = anglais)",
      run: function (args) {
        const en = args[0] && /^en/i.test(args[0]);
        print("Ouverture du " + (en ? "resume (EN)" : "CV (FR)") + "… " + link(en ? CV_EN : CV_FR, "lien direct", true), "term-muted");
        window.open(en ? CV_EN : CV_FR, "_blank", "noopener");
      }
    },
    linkedin: {
      desc: "mon profil LinkedIn",
      run: function () {
        print("→ " + link(LINKEDIN, LINKEDIN, true));
        window.open(LINKEDIN, "_blank", "noopener");
      }
    },
    goto: {
      desc: "va à une page  (goto resume)",
      run: function (args) {
        const target = (args[0] || "").toLowerCase();
        const btn = Array.prototype.find.call(document.querySelectorAll("[data-nav-link]"), function (b) {
          return b.textContent.trim().toLowerCase().indexOf(target) === 0;
        });
        if (!target || !btn) {
          print("goto : pages = about, resume, portfolio, certifications, contact", "term-err");
          return;
        }
        btn.click();
        print("→ page " + esc(btn.textContent.trim()), "term-muted");
      }
    },
    history: {
      desc: "commandes déjà tapées",
      run: function () {
        printLines(hist.map(function (h, i) { return '  <span class="term-num">' + String(i + 1).padStart(3) + "</span>  " + esc(h); }));
      }
    },
    date: { desc: "date et heure", run: function () { print(new Date().toLocaleString("fr-FR")); } },
    echo: { desc: "affiche un texte", run: function (args) { print(esc(args.join(" "))); } },
    clear: { desc: "efface l'écran", run: function () { out.innerHTML = ""; } },
    exit: { desc: "ferme le terminal", run: function () { close(true); } },
    sudo: {
      hidden: true, desc: "",
      run: function (args) {
        const a = args.join(" ");
        if (/hire/.test(a)) {
          printLines([
            '<span class="term-ok">[sudo] mot de passe accepté ✔</span>',
            "Permission accordée. Lancement du processus de recrutement…",
            '<span class="term-hl">→</span> ' + link("mailto:" + EMAIL + "?subject=Opportunit%C3%A9%20pour%20Youssef", "Envoyer un e-mail à Youssef")
          ]);
          return;
        }
        if (/rm/.test(a)) {
          print("Bien essayé 😄 — ce portfolio est en lecture seule.", "term-err");
          return;
        }
        print("sudo : essayez <span class=\"term-k\">sudo hire-me</span>", "term-muted");
      }
    },
    hire: { hidden: true, desc: "", run: function () { COMMANDS.sudo.run(["hire-me"]); } },
    coffee: { hidden: true, desc: "", run: function () { print("☕ Pause café… compilation de nouvelles idées."); } }
  };

  const WELCOME = [
    '<span class="term-hl">Bienvenue dans le terminal de Youssef Ammi</span>',
    'Tapez <span class="term-k">help</span> pour commencer, ou essayez <span class="term-k">neofetch</span>, <span class="term-k">projects</span>, <span class="term-k">git log</span>, <span class="term-k">sudo hire-me</span>.',
    ""
  ];

  // ---------- behaviour ----------
  const hist = [];
  let histIdx = 0;
  let greeted = false;
  let lastFocus = null;

  const runCommand = function (raw) {
    const line = raw.trim();
    echoCmd(line);
    if (!line) return;
    hist.push(line);
    histIdx = hist.length;
    const parts = line.split(/\s+/);
    const name = parts[0].toLowerCase();
    const args = parts.slice(1);
    const cmd = COMMANDS[name];
    if (cmd) {
      try { cmd.run(args); } catch (e) { print("erreur : " + esc(e.message), "term-err"); }
    } else if (resolveProject(name)) {
      COMMANDS.open.run([name]);
    } else {
      print(esc(name) + " : commande introuvable. Tapez <span class=\"term-k\">help</span>.", "term-err");
    }
  };

  const open = function () {
    if (!panel.hidden) { input.focus(); return; }
    lastFocus = document.activeElement;
    panel.hidden = false;
    launcher.classList.add("is-hidden");
    requestAnimationFrame(function () { panel.classList.add("is-open"); });
    if (!greeted) {
      greeted = true;
      printLines(WELCOME);
    }
    setTimeout(function () { input.focus(); }, 60);
  };

  const close = function (restoreFocus) {
    if (panel.hidden) return;
    panel.classList.remove("is-open");
    launcher.classList.remove("is-hidden");
    setTimeout(function () { panel.hidden = true; }, 220);
    if (restoreFocus && lastFocus && lastFocus.focus) lastFocus.focus();
  };

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const v = input.value;
    input.value = "";
    runCommand(v);
  });

  input.addEventListener("keydown", function (e) {
    if (e.key === "ArrowUp") {
      if (histIdx > 0) { histIdx--; input.value = hist[histIdx]; }
      e.preventDefault();
    } else if (e.key === "ArrowDown") {
      if (histIdx < hist.length - 1) { histIdx++; input.value = hist[histIdx]; }
      else { histIdx = hist.length; input.value = ""; }
      e.preventDefault();
    } else if (e.key === "Tab") {
      e.preventDefault();
      const v = input.value;
      const parts = v.split(/\s+/);
      if (parts.length <= 1) {
        const opts = Object.keys(COMMANDS).filter(function (k) { return !COMMANDS[k].hidden && k.indexOf(parts[0]) === 0; });
        if (opts.length === 1) input.value = opts[0] + " ";
        else if (opts.length > 1) { echoCmd(v); print(opts.join("   "), "term-muted"); }
      } else if (parts[0] === "open") {
        const pool = projectIds().concat(Object.keys(ALIASES));
        const opts = pool.filter(function (k, i) { return k.indexOf(parts[1]) === 0 && pool.indexOf(k) === i; });
        if (opts.length === 1) input.value = "open " + opts[0];
        else if (opts.length > 1) { echoCmd(v); print(opts.slice(0, 12).join("   "), "term-muted"); }
      }
    } else if (e.key === "Escape") {
      close(true);
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      out.innerHTML = "";
    }
  });

  body.addEventListener("click", function () {
    if (!window.getSelection().toString()) input.focus();
  });

  panel.querySelector("[data-term-close]").addEventListener("click", function () { close(true); });
  panel.querySelector("[data-term-max]").addEventListener("click", function () { panel.classList.toggle("is-max"); input.focus(); });
  launcher.addEventListener("click", open);

  document.querySelectorAll("[data-open-terminal]").forEach(function (b) {
    b.addEventListener("click", open);
  });

  document.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K")) {
      e.preventDefault();
      if (panel.hidden) open(); else close(true);
    }
  });

  // show the launcher once the intro is over
  const showLauncher = setInterval(function () {
    if (!document.body.classList.contains("is-loading")) {
      clearInterval(showLauncher);
      launcher.classList.add("is-ready");
    }
  }, 200);
})();
