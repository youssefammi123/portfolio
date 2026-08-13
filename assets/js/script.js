'use strict';

// opening / intro — terminal boot sequence
(function () {
  const intro = document.querySelector("[data-site-intro]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const typeEl = document.querySelector("[data-intro-type]");
  const bootEl = document.querySelector("[data-intro-boot]");
  const heroEl = document.querySelector("[data-intro-hero]");
  const terminalEl = document.querySelector("[data-intro-terminal]");

  const finishIntro = function () {
    document.body.classList.remove("is-loading");
    if (intro) intro.classList.add("is-done");
  };

  if (reduceMotion || !intro) {
    finishIntro();
    return;
  }

  const bootLines = [
    { ok: true, text: "mount neural mesh .............. OK" },
    { ok: true, text: "load RAG pipelines ............. OK" },
    { ok: true, text: "init FastAPI / agents .......... OK" },
    { ok: true, text: "hydrate portfolio modules ...... OK" }
  ];

  const sleep = function (ms) {
    return new Promise(function (resolve) { setTimeout(resolve, ms); });
  };

  const typeText = async function (el, text, speed) {
    el.textContent = "";
    for (let i = 0; i < text.length; i++) {
      el.textContent += text.charAt(i);
      await sleep(speed);
    }
  };

  const runBoot = async function () {
    try {
      await typeText(typeEl, "boot portfolio --profile=youssef", 28);
      await sleep(280);

      if (bootEl) {
        bootEl.hidden = false;
        for (let i = 0; i < bootLines.length; i++) {
          const li = document.createElement("li");
          li.innerHTML = "<span class=\"t-ok\">✔</span> " + bootLines[i].text;
          bootEl.appendChild(li);
          await sleep(220);
        }
      }

      await sleep(200);
      if (terminalEl) terminalEl.classList.add("is-fade");
      if (bootEl) bootEl.classList.add("is-fade");
      await sleep(280);

      if (heroEl) {
        heroEl.hidden = false;
        heroEl.classList.add("is-show");
      }
      await sleep(1400);
      finishIntro();
    } catch (err) {
      finishIntro();
    }
  };

  if (document.readyState === "complete") runBoot();
  else window.addEventListener("load", runBoot);

  // safety: never block the site
  window.setTimeout(finishIntro, 5200);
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
        window.scrollTo({ top: 0, behavior: "smooth" });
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
    meta: "CDG Capital · Direction Juridique · Full-stack · Microservices",
    image: "./assets/images/project-contrat-dashboard.png?v=2",
    gallery: [
      "./assets/images/project-contrat-nouveau.png?v=2",
      "./assets/images/project-contrat-decisions.png?v=2",
      "./assets/images/project-contrat-templates.png?v=2",
      "./assets/images/project-contrat-flux.png?v=2"
    ],
    logo: "./assets/images/logos/cdg-capital.png",
    diagram: false,
    ui: true,
    text: "Plateforme métier pour la Direction Juridique : génération de contrats à partir d’un brief, import des versions prestataires (track changes Word), analyse IA des clauses, décisions juriste article par article, OCR des scans, et assistant juridique ancré sur le droit marocain. Workflow complet (statuts, templates, audit, RBAC) — pas un chatbot posé sur des documents.",
    points: [
      "Parcours guidé brief → famille → templates → paramètres → génération LLM (CDG Chat / Ollama / Mistral) + articles JurisMaroc, puis suivi dans le cycle de vie.",
      "Négociation différenciante : import DOCX (commentaires + révisions OOXML), markups MAJOR/MINOR, écran de décisions avec prévisualisation live et export Word — le juriste reste décisionnaire.",
      "Architecture microservices : Next.js 16 / React 19, FastAPI + PostgreSQL, OCR Qwen3-VL, legal-workflow (OpenAI Agents + File Search), SSO Keycloak, Docker / Jenkins."
    ],
    tags: ["Next.js", "React 19", "FastAPI", "PostgreSQL", "Keycloak", "OCR", "Qwen3-VL", "OpenAI Agents", "RAG", "DOCX", "Docker", "Jenkins", "LegalTech"]
  },
  "cdg-ai-juridique": {
    title: "Assistant Juridique IA",
    meta: "CDG Capital · LegalTech · Recette K8s · RAG grounded",
    image: "./assets/images/project-ai-juridique-dark.png?v=2",
    extra: "./assets/images/project-ai-juridique-light.png?v=2",
    logo: "./assets/images/logos/cdg-capital.png",
    diagram: false,
    ui: true,
    text: "Chatbot RAG pour le droit marocain : recherche, extraction et réponses juridiques sourcées (lois, dahirs, circulaires) avec citations cliquables, score de fiabilité « AI as Judge » et SSO Keycloak. Déployé en recette Kubernetes.",
    points: [
      "Frontend React 18 + Vite + Tailwind : streaming SSE, citations interactives, modes Synthèse / Analyse détaillée, dark & light.",
      "Backend FastAPI + agents OpenAI : workflow multi-étapes, JWT Keycloak RS256, Redis (cache 24h + rate limit), PostgreSQL.",
      "MCP Server scraping Jurismaroc (HTTPX parallèle, sessions cookies, extraction LLM) + anti-hallucination claim-by-claim."
    ],
    tags: ["React", "FastAPI", "RAG", "OpenAI Agents", "Agent Builder", "Keycloak", "Redis", "PostgreSQL", "MCP", "SSE", "Kubernetes", "LegalTech"]
  },
  "cdg-datalake": {
    title: "Data Lake",
    meta: "CDG Capital · FinTech · Data Engineering",
    image: "./assets/images/project-datalake-pipeline.png?v=3",
    extra: "./assets/images/project-datalake-watchtower.png?v=3",
    logo: "./assets/images/logos/cdg-capital.png",
    diagram: true,
    text: "Data Lake that turns external unstructured and semi-structured data (PDF, Word, Excel, images, CSV, web) into structured datasets for CDG Capital business lines — economic indicators, financial statements, and press articles.",
    points: [
      "Collecte web (AMMC, BKAM / MONIA, financesnews.ma) vers Object Store Nutanix / S3.",
      "OCR, détection de tableaux (PyTorch R-CNN HRNet) et extraction CSV, orchestrés par Apache Airflow.",
      "Contrôle qualité et correction via WatchTower (Vue.js + FastAPI), règles Spark, Hive Data Lake, Presto et Apache Superset."
    ],
    tags: ["Airflow", "Spark", "OCR", "PyTorch", "Elasticsearch", "PostgreSQL", "Hive", "Superset", "FastAPI", "Vue.js", "S3"]
  },
  "cdg-event-repo": {
    title: "Event Repository",
    meta: "CDG Capital · Event-driven architecture",
    image: "./assets/images/project-event-repo.png",
    extra: "./assets/images/project-event-cicd.png",
    logo: "./assets/images/logos/cdg-capital.png",
    diagram: true,
    text: "Event Repository: an event-driven backbone that captures business events from Core Banking, Payments and CRM, publishes them on Kafka (Avro), and projects them into Oracle, MongoDB and Nexus.",
    points: [
      "Producer batch Spring Batch: Reader JDBC (EVENT_HISTORY) → Processor → Composite Writer (SQL, Mongo, Kafka).",
      "Projector pattern: Converter → Filter → Processor par EventType (microservices extensibles).",
      "CI/CD Jenkins + Maven + Docker + SonarQube + Nexus pour livrer les starters producer / projector."
    ],
    tags: ["Java 17", "Spring", "Spring Batch", "Kafka", "Avro", "Oracle", "MongoDB", "Jenkins", "Docker", "SonarQube"]
  },
  "cdg-idscc": {
    title: "IDSCC — RAG Copilot FinTech",
    meta: "CDG Capital · September 2025 — Present · Casablanca",
    image: "./assets/images/project-cdg-rag.jpg",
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
    title: "Agents IA & MLOps",
    meta: "CDG Capital · September 2025 — Present · Casablanca",
    image: "./assets/images/project-cdg-mlops.jpg",
    logo: "./assets/images/logos/cdg-capital.png",
    text: "Alongside the copilot work, I help industrialize AI at CDG Capital: packaging models and agents, automating runs, and keeping deployments repeatable.",
    points: [
      "Orchestration with Apache Airflow and n8n for scheduled and event-driven jobs.",
      "Container delivery with Docker, Harbor and ArgoCD.",
      "Identity and data layer: Keycloak, PostgreSQL, Flyway."
    ],
    tags: ["MLOps", "Airflow", "ArgoCD", "Docker", "Harbor", "Keycloak", "PostgreSQL"]
  },
  "safran-rag": {
    title: "Aeronautical Data & LLM / RAG",
    meta: "Safran Engineering Services · February 2025 — August 2025 · Casablanca",
    image: "./assets/images/project-safran.jpg",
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
    image: "./assets/images/project-nlp-cv.jpg",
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
    image: "./assets/images/project-azure.jpg",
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
    extra: "./assets/images/project-aws.jpg",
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
    image: "./assets/images/project-face.jpg",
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
    image: "./assets/images/project-estate.jpg",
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
    image: "./assets/images/project-wind.jpg",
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
    image: "./assets/images/project-lms.jpg",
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

const openProjectModal = function (id) {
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
        fig.className = "project-modal-extra is-ui";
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
  } else if (extraWrap) {
    extraWrap.hidden = true;
  }

  points.innerHTML = "";
  project.points.forEach(function (item) {
    const li = document.createElement("li");
    li.textContent = item;
    points.appendChild(li);
  });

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
    el.style.transitionDelay = Math.min(index * 0.05, 0.5) + "s";
    if (revealObserver) revealObserver.observe(el);
    else el.classList.add("visible");
  });
};

const bootReveals = function () {
  const delay = document.body.classList.contains("is-loading") ? 3600 : 120;
  window.setTimeout(observeReveals, delay);
};

if (document.readyState === "complete") bootReveals();
else window.addEventListener("load", bootReveals);
