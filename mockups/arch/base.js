// Shared helpers for the architecture figures: line icons, tech chips and auto-routed connectors.
(function () {
  const ICONS = {
    database: '<ellipse cx="12" cy="5.5" rx="7.5" ry="2.8"/><path d="M4.5 5.5v13c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-13"/><path d="M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8"/>',
    bucket: '<ellipse cx="12" cy="6" rx="8" ry="2.6"/><path d="M4 6l1.9 13.2c.2 1.3 2.9 2.3 6.1 2.3s5.9-1 6.1-2.3L20 6"/><path d="M4.9 12.2c1.4 1 4 1.6 7.1 1.6s5.7-.6 7.1-1.6"/>',
    file: '<path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3v5h5"/>',
    doc: '<path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3v5h5M8.5 13h7M8.5 16.5h7"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="10" r="1.8"/><path d="M21 15.5l-5-5L6 20"/>',
    scan: '<path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16"/><path d="M8 9h8M8 12h8M8 15h5"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
    table: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9.5h18M3 14.5h18M9 4v16M15 4v16"/>',
    cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx=".5"/><path d="M9.5 2.5V6M14.5 2.5V6M9.5 18v3.5M14.5 18v3.5M2.5 9.5H6M2.5 14.5H6M18 9.5h3.5M18 14.5h3.5"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="M8 12.4l2.7 2.6L16 9.6"/>',
    play: '<circle cx="12" cy="12" r="9"/><path d="M10 8.6l5.6 3.4-5.6 3.4z"/>',
    wrench: '<path d="M14.6 6.4a4 4 0 0 0-5.3 5.2L3.8 17.1a1.6 1.6 0 0 0 2.3 2.3l5.5-5.5a4 4 0 0 0 5.2-5.3l-2.6 2.6-2.2-.4-.4-2.2z"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.6" cy="6" r="1.1"/><circle cx="4.6" cy="12" r="1.1"/><circle cx="4.6" cy="18" r="1.1"/>',
    bell: '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.6 1.8H4.4z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
    bars: '<path d="M5.5 20v-7M12 20V5M18.5 20v-10"/>',
    trend: '<rect x="3" y="3.5" width="18" height="17" rx="2.5"/><path d="M7 15.5l3.2-3.4 2.8 2.1 4-5"/>',
    pie: '<path d="M11 4a8 8 0 1 0 9 9h-9z"/><path d="M14 2.8A8 8 0 0 1 21.2 10H14z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.8 3.2 2.8 14.8 0 18M12 3c-2.8 3.2-2.8 14.8 0 18"/>',
    user: '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20.5c.9-3.7 4-5.7 7.5-5.7s6.6 2 7.5 5.7"/>',
    users: '<circle cx="9" cy="8.5" r="3.3"/><path d="M2.8 19.5c.7-3.3 3.2-5 6.2-5s5.5 1.7 6.2 5"/><circle cx="17" cy="7.5" r="2.5"/><path d="M16.5 12.6c2.6-.2 4.4 1.3 5 3.9"/>',
    gears: '<circle cx="9" cy="10" r="2.6"/><path d="M9 4.5v1.8M9 13.7v1.8M3.5 10h1.8M12.7 10h1.8M5.1 6.1l1.3 1.3M11.6 12.6l1.3 1.3M5.1 13.9l1.3-1.3M11.6 7.4l1.3-1.3"/><circle cx="17" cy="17" r="1.9"/><path d="M17 13.5v1.2M17 19.3v1.2M13.5 17h1.2M19.3 17h1.2"/>',
    git: '<circle cx="6.5" cy="5.5" r="2.3"/><circle cx="6.5" cy="18.5" r="2.3"/><circle cx="17.5" cy="8.5" r="2.3"/><path d="M6.5 7.8v8.4M17.5 10.8c0 3.6-4.6 3.6-9.4 5.9"/>',
    sparkles: '<path d="M11 3.5l1.7 4.3 4.3 1.7-4.3 1.7L11 15.5l-1.7-4.3L5 9.5l4.3-1.7z"/><path d="M18 14l.8 2.2 2.2.8-2.2.8L18 20l-.8-2.2-2.2-.8 2.2-.8z"/>',
    code: '<path d="M8.5 7.5L4 12l4.5 4.5M15.5 7.5L20 12l-4.5 4.5M13.5 5l-3 14"/>',
    clipboard: '<rect x="5" y="4.5" width="14" height="16.5" rx="2"/><path d="M9 4.5V3.5h6v1M8.8 11.5l2 2 4.2-4.2M9 17.2h6"/>',
    shield: '<path d="M12 3l7.5 2.8v5.7c0 4.8-3.3 8-7.5 9.5-4.2-1.5-7.5-4.7-7.5-9.5V5.8z"/><path d="M8.8 12l2.3 2.3 4.2-4.3"/>',
    package: '<path d="M12 2.8l8 4.4v9.6l-8 4.4-8-4.4V7.2z"/><path d="M4 7.2l8 4.5 8-4.5M12 11.7v9.5"/>',
    radar: '<path d="M4.5 20a15.5 15.5 0 0 1 15.5-15.5M8.5 20A11.5 11.5 0 0 1 20 8.5M12.5 20a7.5 7.5 0 0 1 7.5-7.5"/>',
    ingest: '<rect x="3" y="4" width="13" height="6.5" rx="1.6"/><rect x="3" y="13.5" width="13" height="6.5" rx="1.6"/><path d="M6.2 7.2h.01M6.2 16.8h.01M17.5 12h4.5M19.8 9.8L22 12l-2.2 2.2"/>',
    graph: '<circle cx="12" cy="12" r="2.3"/><circle cx="5.5" cy="5" r="2"/><circle cx="5.5" cy="19" r="2"/><circle cx="18.5" cy="7" r="2"/><circle cx="18.5" cy="17" r="2"/><path d="M6.9 6.6l3.5 3.6M6.9 17.4l3.5-3.6M14.1 11l2.6-2.7M14.1 13l2.6 2.7"/>',
    sitemap: '<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="3" y="16" width="6" height="5" rx="1"/><rect x="15" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M6 16v-4h12v4"/>',
    cube: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>',
    landmark: '<path d="M3 9.5L12 4l9 5.5M5 10v8M9.6 10v8M14.4 10v8M19 10v8M3 20.5h18"/>',
    puzzle: '<path d="M10 4.5h3.5v1.8a1.8 1.8 0 1 0 3.6 0V4.5H20v5.2h-1.8a1.8 1.8 0 1 0 0 3.6H20v6.2h-5.2v-1.8a1.8 1.8 0 1 0-3.6 0v1.8H4v-6.2h1.8a1.8 1.8 0 1 0 0-3.6H4V4.5z"/>',
    filecheck: '<path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3v5h5M8.8 14.2l2.2 2.2 4.3-4.3"/>',
    split: '<path d="M3 12h6c3 0 3.5-6 8-6h3M9 12c3 0 3.5 6 8 6h3M9 12h11"/><path d="M18 4l2 2-2 2M18 16l2 2-2 2M18 10l2 2-2 2"/>',
    plug: '<path d="M9 3v5M15 3v5M6.5 8h11v3.5a5.5 5.5 0 0 1-11 0zM12 17v4"/>',
    castle: '<path d="M5 21V9.5h2V6.5h2v3h2v-3h2v3h2v-3h2v3h2V21z"/><path d="M10.2 21v-3.6a1.8 1.8 0 0 1 3.6 0V21M12 2.5v4M12 2.5l3 1.2-3 1.2"/>',
    layers: '<path d="M12 3.5l9 4.8-9 4.8-9-4.8z"/><path d="M3 12.8l9 4.8 9-4.8"/>',
    home: '<path d="M3.5 11L12 4l8.5 7v9h-5.5v-6h-6v6H3.5z"/>',
    dag: '<circle cx="5" cy="12" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="19" cy="18" r="2"/><circle cx="12" cy="12" r="2"/><path d="M7 12h3M13.8 11l3.4-3.8M13.8 13l3.4 3.8"/>',
    x: '<circle cx="12" cy="12" r="9"/><path d="M9.2 9.2l5.6 5.6M14.8 9.2l-5.6 5.6"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
    logs: '<path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3v5h5M8.5 12h7M8.5 15h7M8.5 18h4"/>',
    leaf: '<path d="M5 19c0-9 5.5-14 15-14 0 9.5-5 15-14 15"/><path d="M5 19l7-7"/>',
    stream: '<path d="M3 7h12M3 12h18M3 17h12"/><path d="M18 9.5L21 12l-3 2.5"/>'
  };

  const T = (logo, name, extra) => Object.assign({ logo: "../../assets/images/tech/" + logo, name: name }, extra || {});
  const M = (mono, color, name, extra) => Object.assign({ mono: mono, color: color, name: name }, extra || {});
  const TECH = {
    airflow: T("apacheairflow.svg", "Apache Airflow"),
    spark: T("apachespark.svg", "Apache Spark"),
    kafka: T("apachekafka.svg", "Kafka"),
    postgres: T("postgresql.svg", "PostgreSQL"),
    docker: T("docker.svg", "Docker"),
    jenkins: T("jenkins.svg", "Jenkins"),
    fastapi: T("fastapi.svg", "FastAPI"),
    git: T("git.png", "Git"),
    mongodb: T("mongodb.png", "MongoDB"),
    nutanix: M("NX", "#1b4fa0", "Nutanix Objects"),
    s3: M("S3", "#3f8f3a", "Amazon S3"),
    elastic: M("ES", "#00a3a0", "Elasticsearch"),
    pytorch: M("PT", "#ee4c2c", "PyTorch"),
    nvidia: M("NV", "#76b900", "NVIDIA GPU"),
    tesseract: M("Te", "#3a6fd1", "Tesseract"),
    pdftables: M("PDF", "#c8372d", "PDFTables"),
    vue: M("V", "#42b883", "Vue.js"),
    presto: M("P", "#3d7ef0", "Presto"),
    hive: M("H", "#d39b00", "Apache Hive"),
    superset: M("Ss", "#1f9cc0", "Superset"),
    java: M("J", "#e06c00", "Java 17"),
    spring: M("Sp", "#5ea83a", "Spring"),
    springbatch: M("SB", "#5ea83a", "Spring Batch"),
    avro: M("Av", "#2a4f9a", "Avro"),
    oracle: M("O", "#e0251b", "Oracle"),
    nexus: M("Nx", "#1b8f5a", "Nexus"),
    maven: M("Mv", "#b9223a", "Maven"),
    sonar: M("SQ", "#3f8fc7", "SonarQube"),
    react: T("reactjs.png", "React"),
    typescript: T("typescript.png", "TypeScript"),
    tailwind: T("tailwind.png", "Tailwind"),
    keycloak: T("keycloak.svg", "Keycloak"),
    argocd: T("argo.svg", "Argo CD"),
    redis: T("redis.svg", "Redis"),
    kubernetes: T("kubernetes.svg", "Kubernetes"),
    python: T("python.svg", "Python"),
    n8n: T("n8n.svg", "n8n"),
    huggingface: T("huggingface.svg", "Hugging Face"),
    nextjs: T("nextdotjs.svg", "Next.js"),
    grafana: T("grafana.svg", "Grafana"),
    aws: T("amazonaws.svg", "AWS"),
    vite: M("Vi", "#646cff", "Vite"),
    qwen: M("Qw", "#615ced", "Qwen3"),
    openai: M("AI", "#10a37f", "OpenAI"),
    mistral: M("Mi", "#f2610a", "Mistral"),
    ollama: M("Ol", "#2b2b2b", "Ollama"),
    crawl4ai: M("C4", "#0b7285", "Crawl4AI"),
    mcp: M("MCP", "#3a3a48", "MCP"),
    langchain: M("LC", "#1c3c3c", "LangChain"),
    chromadb: M("Ch", "#ff6446", "ChromaDB"),
    flask: M("Fl", "#1f1f1f", "Flask"),
    django: M("Dj", "#0c4b33", "Django"),
    tensorflow: M("TF", "#ff6f00", "TensorFlow"),
    keras: M("K", "#d00000", "Keras"),
    pandas: M("pd", "#150458", "pandas"),
    sklearn: M("sk", "#f7931e", "scikit-learn"),
    electron: M("El", "#47848f", "Electron"),
    azure: M("Az", "#0078d4", "Azure"),
    adf: M("DF", "#0078d4", "Data Factory"),
    databricks: M("Db", "#ff3621", "Databricks"),
    synapse: M("Sy", "#0063b1", "Synapse"),
    powerbi: M("BI", "#e8b800", "Power BI"),
    ecs: M("ECS", "#ff9900", "ECS Fargate"),
    harbor: M("Hb", "#4f9e2d", "Harbor"),
    kustomize: M("Kz", "#326ce5", "Kustomize"),
    helm: M("He", "#0f1689", "Helm"),
    sqlalchemy: M("SA", "#d71f00", "SQLAlchemy"),
    docx: M("W", "#2b5fce", "python-docx"),
    playwright: M("Pw", "#2ead33", "Playwright"),
    statsmodels: M("SM", "#4a6fa5", "statsmodels"),
    tensorboard: M("TB", "#ff8f00", "TensorBoard"),
    shadcn: M("ui", "#111111", "shadcn/ui"),
    zustand: M("Zu", "#5c4a3a", "Zustand"),
    gpt4: M("G4", "#10a37f", "GPT-4"),
    llama: M("Ll", "#0467df", "Llama")
  };

  const icon = (name) => '<svg viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[name] || "") + "</svg>";
  window.__icon = icon;

  document.querySelectorAll("[data-i]").forEach(function (el) {
    el.classList.add("ic");
    el.innerHTML = icon(el.dataset.i);
  });

  const renderTech = function (el) {
    const t = TECH[el.dataset.t];
    if (!t) return;
    el.classList.add("tech");
    const tile = t.logo
      ? '<span class="tile"><img src="' + t.logo + '" alt=""></span>'
      : '<span class="tile mono-tile" style="background:' + t.color + '">' + t.mono + "</span>";
    const label = el.hasAttribute("data-nolabel") ? "" : '<span class="nm">' + (el.dataset.label || t.name) + "</span>";
    el.innerHTML = tile + label;
  };
  window.__tech = renderTech;
  // stack bar: <div class="stackbar" data-stack="react vite typescript …" data-title="Stack"></div>
  document.querySelectorAll("[data-stack]").forEach(function (bar) {
    bar.innerHTML = '<span class="sb-title">' + (bar.dataset.title || "Stack") + "</span>" +
      bar.dataset.stack.trim().split(/\s+/).map(function (k) { return '<span data-t="' + k + '"></span>'; }).join("");
  });
  document.querySelectorAll("[data-t]").forEach(renderTech);

  // ---------- connectors ----------
  const canvas = document.querySelector(".canvas");
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("class", "wires");
  svg.innerHTML =
    '<defs><marker id="ah" viewBox="0 0 10 10" refX="8.6" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">' +
    '<path d="M0 0.8L9.4 5 0 9.2z" fill="context-stroke"/></marker></defs>';
  canvas.appendChild(svg);

  const box = function (id) {
    const el = typeof id === "string" ? document.getElementById(id) : id;
    if (!el) throw new Error("missing #" + id);
    const r = el.getBoundingClientRect();
    const c = canvas.getBoundingClientRect();
    return { x: r.left - c.left, y: r.top - c.top, w: r.width, h: r.height };
  };

  const anchor = function (b, side, f) {
    f = f == null ? 0.5 : f;
    if (side === "l") return [b.x, b.y + b.h * f];
    if (side === "r") return [b.x + b.w, b.y + b.h * f];
    if (side === "t") return [b.x + b.w * f, b.y];
    return [b.x + b.w * f, b.y + b.h];
  };

  const rounded = function (pts, rad) {
    let d = "M" + pts[0][0] + " " + pts[0][1];
    for (let i = 1; i < pts.length - 1; i++) {
      const p = pts[i - 1], q = pts[i], n = pts[i + 1];
      const d1 = Math.hypot(q[0] - p[0], q[1] - p[1]);
      const d2 = Math.hypot(n[0] - q[0], n[1] - q[1]);
      const r = Math.min(rad, d1 / 2, d2 / 2);
      if (r < 0.5) { d += " L" + q[0] + " " + q[1]; continue; }
      const a = [q[0] + (p[0] - q[0]) * r / d1, q[1] + (p[1] - q[1]) * r / d1];
      const b = [q[0] + (n[0] - q[0]) * r / d2, q[1] + (n[1] - q[1]) * r / d2];
      d += " L" + a[0] + " " + a[1] + " Q" + q[0] + " " + q[1] + " " + b[0] + " " + b[1];
    }
    const z = pts[pts.length - 1];
    return d + " L" + z[0] + " " + z[1];
  };

  // link(fromId, side, toId, side, {f1, f2, mx, my, dash, both, label, color, gap})
  window.link = function (a, as, b, bs, o) {
    o = o || {};
    const gap = o.gap == null ? 3 : o.gap;
    const p1 = anchor(box(a), as, o.f1);
    const p2 = anchor(box(b), bs, o.f2);
    // keep a small gap so the arrowhead doesn't touch the card edge
    const nudge = function (p, side, g) {
      if (side === "l") return [p[0] - g, p[1]];
      if (side === "r") return [p[0] + g, p[1]];
      if (side === "t") return [p[0], p[1] - g];
      return [p[0], p[1] + g];
    };
    const s = nudge(p1, as, o.both ? gap : 0);
    const e = nudge(p2, bs, gap);
    const H = function (x) { return x === "l" || x === "r"; };
    let pts;
    if (o.pts) {
      pts = [s].concat(o.pts).concat([e]);
    } else if (H(as) && H(bs)) {
      const mx = o.mx != null ? o.mx : (s[0] + e[0]) / 2;
      pts = Math.abs(s[1] - e[1]) < 0.5 ? [s, e] : [s, [mx, s[1]], [mx, e[1]], e];
    } else if (!H(as) && !H(bs)) {
      if (as === bs) {
        const my = o.my != null ? o.my : (as === "b" ? Math.max(s[1], e[1]) + 30 : Math.min(s[1], e[1]) - 30);
        pts = [s, [s[0], my], [e[0], my], e];
      } else {
        const my = o.my != null ? o.my : (s[1] + e[1]) / 2;
        pts = Math.abs(s[0] - e[0]) < 0.5 ? [s, e] : [s, [s[0], my], [e[0], my], e];
      }
    } else if (H(as)) {
      pts = [s, [e[0], s[1]], e];
    } else {
      pts = [s, [s[0], e[1]], e];
    }
    const path = document.createElementNS(NS, "path");
    path.setAttribute("d", rounded(pts, 10));
    path.setAttribute("class", "wire" + (o.dash ? " dash" : "") + (o.soft ? " soft" : ""));
    if (o.color) path.style.stroke = o.color;
    path.setAttribute("marker-end", "url(#ah)");
    if (o.both) path.setAttribute("marker-start", "url(#ah)");
    svg.appendChild(path);

    if (o.label) {
      // label on the longest segment
      let best = 0, mid = pts[0];
      for (let i = 0; i < pts.length - 1; i++) {
        const L = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
        if (L > best) { best = L; mid = [(pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2]; }
      }
      const g = document.createElementNS(NS, "g");
      g.setAttribute("class", "wire-label");
      const text = document.createElementNS(NS, "text");
      text.textContent = o.label;
      text.setAttribute("x", mid[0]);
      text.setAttribute("y", mid[1] + 4.5);
      text.setAttribute("text-anchor", "middle");
      if (o.color) text.style.fill = o.color;
      g.appendChild(text);
      svg.appendChild(g);
      const bb = text.getBBox();
      const rect = document.createElementNS(NS, "rect");
      rect.setAttribute("x", bb.x - 10);
      rect.setAttribute("y", bb.y - 4);
      rect.setAttribute("width", bb.width + 20);
      rect.setAttribute("height", bb.height + 8);
      rect.setAttribute("rx", 6);
      if (o.labelBg) rect.style.fill = o.labelBg;
      g.insertBefore(rect, text);
    }
  };

  window.addEventListener("load", function () {
    if (typeof window.wire === "function") window.wire();
    document.body.setAttribute("data-ready", "1");
  });
})();
