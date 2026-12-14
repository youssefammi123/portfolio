'use strict';

// opening / intro — a terminal that types real commands, then boots the site
(function () {
  const intro = document.querySelector("[data-site-intro]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const logEl = document.querySelector("[data-intro-log]");
  const windowEl = document.querySelector("[data-intro-window]");
  const skipEl = document.querySelector("[data-intro-skip]");
  const heroEl = document.querySelector("[data-intro-hero]");
  let done = false;

  const finishIntro = function () {
    if (done) return;
    done = true;
    document.body.classList.remove("is-loading");
    if (intro) intro.classList.add("is-done");
    try { sessionStorage.setItem("introSeen", "1"); } catch (e) { /* private mode */ }
    document.removeEventListener("keydown", onKey);
  };

  const onKey = function (e) {
    if (e.key === "Escape" || e.key === "Enter" || e.key === " ") finishIntro();
  };

  let seen = false;
  try { seen = sessionStorage.getItem("introSeen") === "1"; } catch (e) { /* ignore */ }

  if (reduceMotion || !intro || !logEl) {
    finishIntro();
    return;
  }

  document.addEventListener("keydown", onKey);
  intro.addEventListener("click", finishIntro);

  const sleep = function (ms) {
    return new Promise(function (resolve) { setTimeout(resolve, ms); });
  };

  const PROMPT = "youssef@cdg:~$";

  const SCRIPT = [
    { cmd: "whoami", out: [
      ["youssef.ammi", "t-hl"],
      ["AI Engineer @ CDG Capital, Casablanca", ""]
    ] },
    { cmd: "git log --all --author=\"youssef\" --oneline | wc -l", out: [
      ["1360", "t-num"]
    ] },
    { cmd: "ls ~/projects", out: [
      ["contract-assistant/  legal-ai/  data-lake/", "t-dir"],
      ["event-repository/  gitops/  sofra-menu-3d/", "t-dir"]
    ] },
    { cmd: "cat stack.txt", out: [
      ["ai     → Python · FastAPI · LangChain · MCP · Hugging Face", ""],
      ["data   → Kafka · Spark · Airflow · PostgreSQL", ""],
      ["ops    → Docker · Kubernetes · Argo CD · Jenkins", ""]
    ] },
    { cmd: "ls ~/certs | grep -i claude", out: [
      ["claude-101  claude-api  claude-code-in-action", "t-dir"],
      ["model-context-protocol  agent-skills", "t-dir"]
    ] },
    { cmd: "./start-portfolio.sh", out: [
      ["<span class=\"t-ok\">✔</span> load LLM / RAG pipelines ........ OK", "html"],
      ["<span class=\"t-ok\">✔</span> connect Kafka event bus ......... OK", "html"],
      ["<span class=\"t-ok\">✔</span> deploy to kubernetes (argocd) ... OK", "html"],
      ["<span class=\"t-ok\">✔</span> light up the eclipse ........... OK", "html"]
    ] }
  ];

  const addLine = function (html, cls) {
    const div = document.createElement("div");
    div.className = "t-line" + (cls ? " " + cls : "");
    div.innerHTML = html;
    logEl.appendChild(div);
    logEl.scrollTop = logEl.scrollHeight;
    return div;
  };

  const typeCmd = async function (text, speed) {
    const line = addLine("<span class=\"t-prompt\">" + PROMPT + "</span> <span class=\"t-cmd\"></span><span class=\"t-caret\">█</span>");
    const cmdEl = line.querySelector(".t-cmd");
    for (let i = 0; i < text.length; i++) {
      if (done) return;
      cmdEl.textContent += text.charAt(i);
      await sleep(speed);
    }
    const caret = line.querySelector(".t-caret");
    if (caret) caret.remove();
  };

  const run = async function () {
    try {
      const fast = seen;
      for (let i = 0; i < SCRIPT.length; i++) {
        if (done) return;
        const step = SCRIPT[i];
        await typeCmd(step.cmd, fast ? 6 : (step.cmd.length > 30 ? 16 : 34));
        await sleep(fast ? 60 : 280);
        for (let j = 0; j < step.out.length; j++) {
          if (done) return;
          const o = step.out[j];
          if (o[1] === "html") addLine(o[0], "t-out");
          else {
            const l = addLine("", "t-out " + o[1]);
            l.textContent = o[0];
          }
          await sleep(fast ? 30 : 170);
        }
        await sleep(fast ? 60 : 380);
      }

      if (done) return;
      if (windowEl) windowEl.classList.add("is-fade");
      if (skipEl) skipEl.classList.add("is-fade");
      await sleep(320);
      if (windowEl) windowEl.hidden = true;
      if (skipEl) skipEl.hidden = true;

      if (heroEl) {
        heroEl.hidden = false;
        heroEl.classList.add("is-show");
      }
      await sleep(fast ? 700 : 2000);
      finishIntro();
    } catch (err) {
      finishIntro();
    }
  };

  if (document.readyState === "complete") run();
  else window.addEventListener("load", run);

  // safety: never block the site
  window.setTimeout(finishIntro, 22000);
})();


// element toggle function
const elementToggleFunc = function (elem) { elem.classList.toggle("active"); }



// sidebar variables
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

// sidebar toggle functionality for mobile
if (sidebarBtn) {
  sidebarBtn.addEventListener("click", function () { elementToggleFunc(sidebar); });
}



// testimonials variables
const testimonialsItem = document.querySelectorAll("[data-testimonials-item]");
const modalContainer = document.querySelector("[data-modal-container]");
const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
const overlay = document.querySelector("[data-overlay]");

// modal variable
const modalImg = document.querySelector("[data-modal-img]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalText = document.querySelector("[data-modal-text]");

// modal toggle function
const testimonialsModalFunc = function () {
  if (!modalContainer || !overlay) return;
  modalContainer.classList.toggle("active");
  overlay.classList.toggle("active");
}

// add click event to all modal items
for (let i = 0; i < testimonialsItem.length; i++) {

  testimonialsItem[i].addEventListener("click", function () {

    modalImg.src = this.querySelector("[data-testimonials-avatar]").src;
    modalImg.alt = this.querySelector("[data-testimonials-avatar]").alt;
    modalTitle.innerHTML = this.querySelector("[data-testimonials-title]").innerHTML;
    modalText.innerHTML = this.querySelector("[data-testimonials-text]").innerHTML;

    testimonialsModalFunc();

  });

}

// add click event to modal close button
if (modalCloseBtn) modalCloseBtn.addEventListener("click", testimonialsModalFunc);
if (overlay) overlay.addEventListener("click", testimonialsModalFunc);



// custom select variables
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-selecct-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");

if (select) {
  select.addEventListener("click", function () { elementToggleFunc(this); });
}

// add event in all select items
for (let i = 0; i < selectItems.length; i++) {
  selectItems[i].addEventListener("click", function () {

    let selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    elementToggleFunc(select);
    filterFunc(selectedValue);

  });
}

// filter variables
const filterItems = document.querySelectorAll("[data-filter-item]");

const filterFunc = function (selectedValue) {

  for (let i = 0; i < filterItems.length; i++) {

    if (selectedValue === "all") {
      filterItems[i].classList.add("active");
    } else if (selectedValue === filterItems[i].dataset.category) {
      filterItems[i].classList.add("active");
    } else {
      filterItems[i].classList.remove("active");
    }

  }

  document.querySelectorAll(".project-item").forEach(function (el) {
    el.classList.remove("visible");
    el.style.transitionDelay = "0s";
  });

  requestAnimationFrame(function () {
    if (typeof observeReveals === "function") observeReveals();
  });

}

// add event in all filter button items for large screen
let lastClickedBtn = filterBtn[0];

for (let i = 0; i < filterBtn.length; i++) {

  filterBtn[i].addEventListener("click", function () {

    let selectedValue = this.innerText.toLowerCase();
    if (selectValue) selectValue.innerText = this.innerText;
    filterFunc(selectedValue);

    lastClickedBtn.classList.remove("active");
    this.classList.add("active");
    lastClickedBtn = this;

  });

}



// contact form variables
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

// add event to all form input field
for (let i = 0; i < formInputs.length; i++) {
  formInputs[i].addEventListener("input", function () {

    // check form validation
    if (form.checkValidity()) {
      formBtn.removeAttribute("disabled");
    } else {
      formBtn.setAttribute("disabled", "");
    }

  });
}



// page navigation variables
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

const restartPageAnimation = function (page) {
  page.style.animation = "none";
  // force reflow
  void page.offsetWidth;
  page.style.animation = "";
};

// add event to all nav link
for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function () {
    const pageName = this.textContent.trim().toLowerCase();

    for (let j = 0; j < pages.length; j++) {
      if (pageName === pages[j].dataset.page) {
        pages[j].classList.add("active");
        navigationLinks[j].classList.add("active");
        restartPageAnimation(pages[j]);
        window.scrollTo({ top: 0, behavior: "instant" });
        observeReveals();
      } else {
        pages[j].classList.remove("active");
        navigationLinks[j].classList.remove("active");
      }
    }

  });
}



const PROJECTS = {
  "cdg-ai-contrats": {
    title: "Assistant Contrat Juridique",
    meta: "CDG Capital · Direction Juridique · juin → déc. 2026 · 832 commits",
    image: "./assets/images/shot-contrat-dashboard.webp?v=shot2",
    gallery: [
      "./assets/images/shot-contrat-nouveau.webp?v=shot2",
      "./assets/images/shot-contrat-decisions.webp?v=shot2",
      "./assets/images/shot-contrat-templates.webp?v=shot2",
      "./assets/images/shot-contrat-flux.webp?v=shot2"
    ],
    logo: "./assets/images/logos/cdg-capital.png",
    diagram: false,
    ui: true,
    text: "Plateforme métier de la Direction Juridique : génération de contrats à partir des modèles Word de la banque, négociation des versions prestataires, revue avant signature. Le juriste reste décisionnaire. Je suis le premier contributeur du frontend et je travaille sur le moteur de génération côté backend (832 commits sur 4 dépôts).",
    points: [
      "Génération article par article : lecture du plan réel des .docx (styles, numérotation Word, tableaux), registre des faits saisis, contradictions détectées et reformulées, relecture « aller-retour » du contrat final.",
      "Garde-fous LLM : Qwen3 en mode JSON à température 0, budget de jetons, file de génération unique entre workers gunicorn, audits OWASP LLM par prompts juges.",
      "Revue : « Preuve des faits », « Modifications vs modèle », score de confiance par article, fiche « Contrôle avant signature », export Word fidèle au modèle.",
      "Anonymisation des données sensibles avant tout appel LLM : intégration de l'API d'anonymisation de l'équipe, routage dédié vers un LLM interne.",
      "Frontend migré de Next.js vers Vite ; RBAC administrateur / juriste via Keycloak ; déploiement GitOps (Kustomize + ArgoCD)."
    ],
    tags: ["FastAPI", "SQLAlchemy", "Alembic", "PostgreSQL", "pgvector", "Redis", "Qwen3", "Mistral", "Ollama", "OpenAI", "python-docx", "Tesseract", "React", "Vite", "TypeScript", "Tailwind", "shadcn/ui", "Zustand", "Keycloak", "Docker", "Jenkins", "ArgoCD"]
  },
  "cdg-ai-juridique": {
    title: "Assistant Juridique IA",
    meta: "CDG Capital · LegalTech · févr. → déc. 2026 · 93 commits",
    image: "./assets/images/shot-juridique-dark.webp?v=shot2",
    extra: "./assets/images/shot-juridique-light.webp?v=shot2",
    logo: "./assets/images/logos/cdg-capital.png",
    diagram: false,
    ui: true,
    text: "Assistant sur le droit marocain : recherche dans les lois, dahirs, circulaires et décisions de justice, réponses sourcées avec citations cliquables et niveau de fiabilité. SSO Keycloak, déployé en recette Kubernetes.",
    points: [
      "Workflow d'agents OpenAI avec File Search, pipeline de classement et service de similarité des réponses.",
      "Scraping JurisMaroc migré vers Crawl4AI et exposé en serveur MCP (session persistante, compatible K8s read-only).",
      "Frontend React 18 + Vite + Tailwind : streaming, citations interactives, bouton stop/copier, phases de chargement animées.",
      "Accès conditionné à un rôle Keycloak, cache et rate limit Redis, PostgreSQL."
    ],
    tags: ["FastAPI", "OpenAI Agents SDK", "MCP", "Crawl4AI", "Playwright", "React", "Vite", "Tailwind", "Keycloak", "Redis", "PostgreSQL", "Kubernetes", "ArgoCD"]
  },
  "cdg-datalake": {
    title: "Data Lake — données externes",
    meta: "CDG Capital · Data Engineering · sept. 2025 → févr. 2026 · 146 commits",
    image: "./assets/images/project-datalake-public.png?v=pub1",
    logo: "./assets/images/logos/cdg-capital.png",
    diagram: true,
    text: "Plateforme qui transforme des données externes (sites web, PDF, Excel, documents scannés) en jeux de données structurés pour les équipes métiers. J'y ai repris et fiabilisé les pipelines de collecte orchestrés avec Airflow.",
    points: [
      "Scrapers web robustes avec Selenium : sélecteurs de secours, gestion des blocages, filtrage par date.",
      "Traitement documentaire : OCR, détection et extraction de tableaux, classification des documents.",
      "Indexation pour la recherche avec relance automatique et backoff exponentiel ; API Flask pour les exports.",
      "Calcul distribué avec Spark sur un stockage objet compatible S3."
    ],
    tags: ["Airflow", "Selenium", "BeautifulSoup", "pandas", "Spark", "Flask", "S3"]
  },
  "cdg-event-repo": {
    title: "Event Repository — Java & Kafka",
    meta: "CDG Capital · Event-driven architecture · nov. → déc. 2025",
    image: "./assets/images/project-event-public.png?v=pub1",
    logo: "./assets/images/logos/cdg-capital.png",
    diagram: true,
    text: "Socle événementiel qui capte les changements des applications métiers, les publie sur Kafka avec des schémas Avro et les projette dans des bases relationnelles et documentaires. J'y ai développé des microservices producteurs et projecteurs.",
    points: [
      "Producteurs Spring Batch : lecture, transformation et publication d'événements typés.",
      "Projecteurs Spring Boot : consommation des événements et mise à jour des vues métier.",
      "Contrats d'événements versionnés (Avro) et migrations de schémas avec Flyway.",
      "Build Maven, intégration continue et analyse de la qualité du code."
    ],
    tags: ["Java 17", "Spring Boot", "Spring Kafka", "Spring Batch", "Avro", "Flyway", "Maven"]
  },
  "cdg-idscc": {
    title: "IDSCC — RAG Copilot FinTech",
    meta: "CDG Capital · September 2025 — Present · Casablanca",
    image: "./assets/images/shot-idscc.webp?v=shot2",
    logo: "./assets/images/logos/cdg-capital.png",
    text: "At CDG Capital I design AI systems for investment banking: retrieval-augmented generation over internal knowledge, document intelligence, and agent workflows that help analysts move from raw files to a usable answer.",
    points: [
      "RAG pipelines over financial and internal documents, with OCR for scanned sources.",
      "Claude-based agents and n8n orchestrations for multi-step research tasks.",
      "Focus on reliability, access control and auditability in a regulated FinTech context."
    ],
    tags: ["LLM", "RAG", "Claude", "OCR", "n8n", "FinTech", "Python"]
  },
  "cdg-mlops": {
    title: "GitOps & MLOps",
    meta: "CDG Capital · juil. → déc. 2026 · 292 commits de déploiement",
    image: "./assets/images/shot-mlops.webp?v=shot2",
    logo: "./assets/images/logos/cdg-capital.png",
    text: "Je livre moi-même mes applications en recette, de l'image Docker jusqu'au cluster Kubernetes, en GitOps.",
    points: [
      "Manifestes Kubernetes / Kustomize : app FastAPI, worker, service de scraping MCP, frontend + ingress, PostgreSQL (pgvector) et Redis en StatefulSet, NetworkPolicy, gestion des secrets.",
      "Images construites par Jenkins, stockées dans un registre privé et synchronisées par ArgoCD ; enchaînement build → tag → sync automatisé.",
      "Orchestration Airflow et n8n, identité Keycloak, migrations Flyway / Alembic."
    ],
    tags: ["Kubernetes", "Kustomize", "ArgoCD", "Helm", "Jenkins", "Docker", "Keycloak", "Airflow", "n8n"]
  },
  "sofra": {
    title: "Sofra — Menu 3D pour restaurants",
    meta: "Side project · équipe de 3 · sept. → déc. 2026 · 78 commits",
    image: "./assets/images/project-sofra-menu.png",
    gallery: [
      "./assets/images/project-sofra-arabe.png",
      "./assets/images/project-sofra-kds.png",
      "./assets/images/project-sofra-mobile.png"
    ],
    logo: "",
    diagram: false,
    ui: true,
    text: "Plateforme SaaS qui couvre tout le service d'un restaurant. Le client scanne le QR code de sa table, feuillette un menu en forme de livre et voit chaque plat en 3D avant de commander ; cuisine, salle et caisse suivent la commande en temps réel.",
    points: [
      "Aperçu 3D des plats : la photo est traitée par un worker interne puis rendue avec Three.js, validée par le propriétaire avant publication.",
      "Menu FR / EN / AR (RTL), commande à table, à emporter ou en livraison, promotions et fidélité.",
      "Espace staff : pilotage, écran cuisine temps réel (SSE), plan de salle, caisse, réservations, stock.",
      "Migration Next.js → SPA React + Vite sur backend Spring Boot ; recette E2E automatisée avec captures et rapports."
    ],
    tags: ["React 19", "Vite", "TypeScript", "Tailwind", "framer-motion", "Three.js", "Java 17", "Spring Boot", "JPA", "PostgreSQL", "Flyway", "SSE", "Docker", "nginx"]
  },
  "safran-rag": {
    title: "Aeronautical Data & LLM / RAG",
    meta: "Safran Engineering Services · February 2025 — August 2025 · Casablanca",
    image: "./assets/images/shot-safran.webp?v=shot2",
    logo: "./assets/images/logos/safran.svg",
    text: "Final-year data science internship: automate aeronautical data preparation and support engineering decisions with NLP, LLM fine-tuning and RAG.",
    points: [
      "Automated processing and preprocessing of aeronautical datasets.",
      "Fine-tuned LLM models and RAG for domain Q&A and decision support.",
      "Desktop/web delivery with Python, React, TypeScript and Electron."
    ],
    tags: ["Python", "Pandas", "LLM", "RAG", "NLP", "React", "TypeScript", "Electron"]
  },
  "nlp-cv": {
    title: "NLP CV Analysis System",
    meta: "3D Smart Factory · PFA · juil. 2024 — févr. 2025 · Mohammedia",
    image: "./assets/images/shot-nlp-cv.webp?v=shot2",
    extra: "./assets/images/project-nlp-cv-architecture.png",
    logo: "./assets/images/logos/3d-smart-factory.png",
    video: "./assets/videos/nlp-cv-demo.mp4",
    videoCaption: "Démo applicative — analyse de CV & tests adaptatifs (RAG / LLM)",
    diagram: true,
    link: "https://www.linkedin.com/posts/youssef-am_nlp-rag-llm-activity-7268365782978289664-m_I_",
    linkLabel: "Voir le post LinkedIn + démo",
    linkIcon: "logo-linkedin",
    text: "Stage PFA chez 3D Smart Factory : application React + Flask pour analyser des CV (extraction de compétences vs fiches de poste) et générer des tests de recrutement adaptatifs en temps réel avec RAG et LLM (GPT-4). Livré en équipe sous Scrum.",
    points: [
      "Extraction et comparaison des compétences par rapport aux job descriptions.",
      "Générateur de questions adaptatives (RAG / LLM) pour des évaluations live.",
      "Pipeline embeddings (LangChain, Hugging Face, Llama) + collections ChromaDB (CV, jobs, questions).",
      "App React + Flask, APIs REST, GitHub — équipe PFA encadrée (Thierry Bertin Gardelle)."
    ],
    tags: ["NLP", "RAG", "LLM", "GPT-4", "LangChain", "ChromaDB", "React", "Flask", "API", "Scrum", "3D Smart Factory"]
  },
  "azure-de": {
    title: "Azure Data Engineering",
    meta: "ENSAO · Data Engineering",
    image: "./assets/images/shot-azure.webp?v=shot2",
    logo: "./assets/images/logos/ensao.png",
    text: "End-to-end analytics on Azure: ingest, transform and serve data for reporting.",
    points: [
      "ETL pipelines with Azure Data Factory.",
      "Processing and lakehouse patterns on Databricks.",
      "Serving with Synapse Analytics and Power BI dashboards."
    ],
    tags: ["Azure Data Factory", "Databricks", "Synapse", "Power BI", "ETL"]
  },
  "kafka-rt": {
    title: "Data en temps réel",
    meta: "ENSAO · déc. 2024 – janv. 2025 · Big Data Streaming",
    image: "./assets/images/project-kafka-grafana.png?v=1",
    extra: "./assets/images/project-kafka-architecture.png?v=1",
    logo: "./assets/images/logos/ensao.png",
    diagram: false,
    ui: true,
    link: "https://github.com/ismaillakhloufi/real-time-analytics-dashboard",
    linkLabel: "GitHub — real-time-analytics-dashboard",
    text: "Pipeline d'analytique en temps réel sur les cours boursiers (Yahoo Finance) : ingestion Kafka, traitement Spark Streaming (moyennes mobiles), stockage InfluxDB et visualisation live Grafana (candlesticks, KPIs). Orchestré avec Docker Compose. Équipe : Ismail Lakhloufi, Youssef Ammi, Achraf Bourki.",
    points: [
      "Producteur Kafka → topics de streaming ; ZooKeeper pour la coordination du cluster.",
      "Spark Streaming consomme le flux, calcule les indicateurs et charge InfluxDB.",
      "Dashboard Grafana : volume, variation journalière, high/low, prix moyen, graphiques candlestick (ex. TSLA)."
    ],
    tags: ["Grafana", "Kafka", "Spark", "InfluxDB", "ZooKeeper", "Docker Compose", "Yahoo Finance", "GitHub"]
  },
  "aws-ms": {
    title: "AWS — Monolithe → Microservices & CI/CD",
    meta: "ENSAO · Projet AWS · Transition monolithique → microservices",
    image: "./assets/images/project-aws-cicd-arch.png?v=1",
    extra: "./assets/images/shot-aws.webp?v=shot2",
    logo: "./assets/images/logos/ensao.png",
    diagram: true,
    text: "Transformation d'une application monolithique vers des microservices sur AWS pour gagner en scalabilité, maintenabilité et efficacité de déploiement. Pipeline CI/CD automatisé jusqu'à ECS Fargate, derrière un load balancer haute disponibilité.",
    points: [
      "ECR pour les images Docker ; CodeCommit pour le code et les specs (task definition ECS, appspec CodeDeploy).",
      "CodePipeline orchestre le flux ; CodeDeploy automatise les mises à jour sans interruption.",
      "Runtime ECS Fargate dans un VPC (subnets publics, Internet Gateway, Application Load Balancer) — microservices mis à jour indépendamment."
    ],
    tags: ["AWS", "ECS Fargate", "ECR", "CodeCommit", "CodePipeline", "CodeDeploy", "Docker", "Load Balancer", "CI/CD", "Microservices"]
  },
  "face-cnn": {
    title: "Facial Expression Recognition",
    meta: "ENSAO · February 2023 — June 2023",
    image: "./assets/images/shot-face.webp?v=shot2",
    logo: "./assets/images/logos/ensao.png",
    text: "Team lead on a CNN that classifies human facial expressions from images (FER2013 / Kaggle), trained with TensorFlow and Keras.",
    points: [
      "Dataset collection, cleaning and augmentation.",
      "CNN architecture, training and hyperparameter search.",
      "Final report and real-time demonstration."
    ],
    tags: ["CNN", "TensorFlow", "Keras", "Python", "Deep Learning"]
  },
  "estate": {
    title: "Real Estate Price Analysis",
    meta: "Academic project",
    image: "./assets/images/shot-estate.webp?v=shot2",
    logo: "",
    text: "Predict listing prices from housing features with multiple regression — from cleaning and EDA to a readable model.",
    points: [
      "Feature preparation and exploratory analysis.",
      "Multiple linear regression and error diagnostics."
    ],
    tags: ["Python", "Regression", "Pandas", "Statistics"]
  },
  "wind": {
    title: "Wind Speed Forecasting",
    meta: "Academic project · Time series",
    image: "./assets/images/shot-wind.webp?v=shot2",
    logo: "",
    text: "Compare classical and deep time-series models on wind speed: ARIMA against RNN, LSTM and ANN.",
    points: [
      "Stationarity checks and ARIMA baselines.",
      "Sequence models (RNN / LSTM / ANN) and forecast comparison."
    ],
    tags: ["ARIMA", "RNN", "LSTM", "ANN", "Time Series"]
  },
  "lms": {
    title: "Learning Recommendation System",
    meta: "ENSAO PFA · February 2024 — June 2024",
    image: "./assets/images/shot-lms.webp?v=shot2",
    logo: "./assets/images/logos/ensao.png",
    text: "Django app that recommends an LMS from user needs. Models include KNN, SVM and a decision tree, tracked with TensorBoard.",
    points: [
      "Need analysis and selection criteria for LMS platforms.",
      "Cleaning and modeling; KNN, SVM and decision tree.",
      "Local deployment of a responsive Django interface."
    ],
    tags: ["Django", "KNN", "SVM", "Decision Tree", "TensorBoard", "Scrum"]
  }
};

const projectModal = document.querySelector("[data-project-modal]");
const projectOverlay = document.querySelector("[data-project-overlay]");
const projectClose = document.querySelector("[data-project-close]");
const projectLinks = document.querySelectorAll("[data-project]");

var openProjectModal = function (id) {
  const project = PROJECTS[id];
  if (!project || !projectModal) return;

  const banner = projectModal.querySelector(".project-modal-banner");
  const img = projectModal.querySelector("[data-project-modal-img]");
  const logo = projectModal.querySelector("[data-project-modal-logo]");
  const meta = projectModal.querySelector("[data-project-modal-meta]");
  const title = projectModal.querySelector("[data-project-modal-title]");
  const text = projectModal.querySelector("[data-project-modal-text]");
  const points = projectModal.querySelector("[data-project-modal-points]");
  const tags = projectModal.querySelector("[data-project-modal-tags]");
  const extraWrap = projectModal.querySelector("[data-project-modal-extra-wrap]");
  const extraImg = projectModal.querySelector("[data-project-modal-extra]");
  const galleryEl = projectModal.querySelector("[data-project-modal-gallery]");
  const linkEl = projectModal.querySelector("[data-project-modal-link]");
  const linkText = projectModal.querySelector("[data-project-modal-link-text]");
  const linkIcon = projectModal.querySelector("[data-project-modal-link-icon]");
  const videoWrap = projectModal.querySelector("[data-project-modal-video-wrap]");
  const videoEl = projectModal.querySelector("[data-project-modal-video]");
  const videoSrc = projectModal.querySelector("[data-project-modal-video-src]");
  const videoCaption = projectModal.querySelector("[data-project-modal-video-caption]");

  img.src = project.image;
  img.alt = project.title;
  meta.textContent = project.meta;
  title.textContent = project.title;
  text.textContent = project.text;

  if (project.diagram) {
    banner.classList.add("is-diagram");
    banner.classList.remove("is-ui");
  } else if (project.ui) {
    banner.classList.add("is-ui");
    banner.classList.remove("is-diagram");
  } else {
    banner.classList.remove("is-diagram");
    banner.classList.remove("is-ui");
  }

  // product shots carry their own backdrop: no frame, edge to edge
  if (/\/shot-/.test(project.image)) {
    banner.classList.remove("is-diagram", "is-ui");
    banner.classList.add("is-shot");
  } else {
    banner.classList.remove("is-shot");
  }

  if (project.logo) {
    logo.src = project.logo;
    logo.hidden = false;
  } else {
    logo.removeAttribute("src");
    logo.hidden = true;
  }

  if (project.link && linkEl) {
    linkEl.href = project.link;
    if (linkText) linkText.textContent = project.linkLabel || "View on GitHub";
    if (linkIcon) linkIcon.setAttribute("name", project.linkIcon || "logo-github");
    linkEl.hidden = false;
  } else if (linkEl) {
    linkEl.hidden = true;
  }

  if (project.video && videoWrap && videoEl && videoSrc) {
    videoSrc.src = project.video;
    videoEl.load();
    if (videoCaption) {
      videoCaption.textContent = project.videoCaption || "Démo vidéo";
      videoCaption.hidden = !project.videoCaption;
    }
    videoWrap.hidden = false;
  } else if (videoWrap) {
    if (videoEl) {
      videoEl.pause();
      if (videoSrc) videoSrc.removeAttribute("src");
      videoEl.load();
    }
    videoWrap.hidden = true;
  }

  if (galleryEl) {
    galleryEl.innerHTML = "";
    if (project.gallery && project.gallery.length) {
      project.gallery.forEach(function (src, index) {
        const fig = document.createElement("figure");
        fig.className = "project-modal-extra " + (/\/shot-/.test(src) ? "is-shot" : "is-ui");
        const gImg = document.createElement("img");
        gImg.src = src;
        gImg.alt = project.title + " — vue " + (index + 2);
        gImg.loading = "lazy";
        fig.appendChild(gImg);
        galleryEl.appendChild(fig);
      });
      galleryEl.hidden = false;
    } else {
      galleryEl.hidden = true;
    }
  }

  if (project.extra && extraWrap && extraImg && !(project.gallery && project.gallery.length)) {
    extraImg.src = project.extra;
    extraImg.alt = project.title + " — detail";
    extraWrap.hidden = false;
    if (/architecture|cicd-arch|aws-cicd-arch/i.test(project.extra)) {
      extraWrap.classList.remove("is-ui");
      extraWrap.classList.add("is-diagram-extra");
    } else if (project.ui) {
      extraWrap.classList.add("is-ui");
      extraWrap.classList.remove("is-diagram-extra");
    } else {
      extraWrap.classList.remove("is-ui");
      extraWrap.classList.remove("is-diagram-extra");
    }
    extraWrap.classList.toggle("is-shot", /\/shot-/.test(project.extra));
  } else if (extraWrap) {
    extraWrap.hidden = true;
  }

  points.innerHTML = "";
  project.points.forEach(function (item) {
    const li = document.createElement("li");
    li.textContent = item;
    points.appendChild(li);
  });

  const commitsWrap = projectModal.querySelector("[data-project-modal-commits]");
  const commitList = projectModal.querySelector("[data-project-modal-commit-list]");
  if (commitsWrap && commitList) {
    commitList.innerHTML = "";
    if (project.commits && project.commits.length) {
      project.commits.forEach(function (c) {
        const li = document.createElement("li");
        li.textContent = c;
        commitList.appendChild(li);
      });
      commitsWrap.hidden = false;
    } else {
      commitsWrap.hidden = true;
    }
  }

  tags.innerHTML = "";
  project.tags.forEach(function (tag) {
    const span = document.createElement("span");
    span.className = "cv-tag";
    span.textContent = tag;
    tags.appendChild(span);
  });

  projectModal.hidden = false;
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      projectModal.classList.add("active");
    });
  });
  document.body.style.overflow = "hidden";
};

const closeProjectModal = function () {
  if (!projectModal || !projectModal.classList.contains("active")) return;
  const videoEl = projectModal.querySelector("[data-project-modal-video]");
  if (videoEl) videoEl.pause();
  projectModal.classList.remove("active");
  document.body.style.overflow = "";
  setTimeout(function () {
    if (!projectModal.classList.contains("active")) projectModal.hidden = true;
  }, 420);
};

for (let i = 0; i < projectLinks.length; i++) {
  projectLinks[i].addEventListener("click", function (event) {
    event.preventDefault();
    openProjectModal(this.getAttribute("data-project"));
  });
}

if (projectClose) projectClose.addEventListener("click", closeProjectModal);
if (projectOverlay) projectOverlay.addEventListener("click", closeProjectModal);

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") closeProjectModal();
});


// smooth reveal on scroll
const revealObserver = ("IntersectionObserver" in window)
  ? new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" })
  : null;

const observeReveals = function () {
  document.querySelectorAll(".service-item, .timeline-item, .project-item.active, .blog-post-item, .skill-group, .clients-item").forEach(function (el, index) {
    el.classList.add("reveal");
    el.classList.remove("visible");
    el.style.transitionDelay = Math.min(index * 0.015, 0.09) + "s";
    if (revealObserver) revealObserver.observe(el);
    else el.classList.add("visible");
  });
};

// start the reveals once the intro has handed over to the site
const bootReveals = function () {
  const wait = window.setInterval(function () {
    if (document.body.classList.contains("is-loading")) return;
    window.clearInterval(wait);
    window.setTimeout(observeReveals, 120);
  }, 100);
};

if (document.readyState === "complete") bootReveals();
else window.addEventListener("load", bootReveals);


/* CV viewer: the eye buttons open the PDF in a modal instead of downloading it. */
(function () {
  const viewer = document.querySelector("[data-cv-viewer]");
  if (!viewer) return;
  const frame = viewer.querySelector("[data-cv-frame]");
  const title = viewer.querySelector(".cv-viewer-title");
  const download = viewer.querySelector("[data-cv-download]");
  let opener = null;

  // Phones and browsers without an inline PDF viewer get the PDF in a new tab instead.
  const canEmbed = () => navigator.pdfViewerEnabled !== false && window.matchMedia("(min-width: 700px)").matches;

  function open(src, name, trigger) {
    if (!canEmbed()) { window.open(src, "_blank", "noopener"); return; }
    opener = trigger;
    title.textContent = name;
    download.href = src;
    frame.src = src + "#view=FitH";
    frame.title = name;
    viewer.hidden = false;
    document.body.classList.add("cv-viewer-open");
    viewer.querySelector("button[data-cv-close]").focus();
  }

  function close() {
    if (viewer.hidden) return;
    viewer.hidden = true;
    frame.src = "about:blank";
    document.body.classList.remove("cv-viewer-open");
    if (opener) opener.focus();
  }

  document.querySelectorAll("[data-cv-view]").forEach(function (el) {
    el.addEventListener("click", function (e) {
      e.preventDefault();
      open(el.dataset.cvView, el.dataset.cvTitle || "CV", el);
    });
  });
  viewer.querySelectorAll("[data-cv-close]").forEach(function (el) { el.addEventListener("click", close); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
})();
