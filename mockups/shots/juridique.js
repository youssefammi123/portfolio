// Assistant Juridique screens: shared top bar + conversation list, and a few extra icons (data-j="name").
(function () {
  const J = {
    scale: '<path d="M12 3v18M7 21h10M4 7h16M6.5 7l-3 7a3.2 3.2 0 0 0 6 0zM17.5 7l-3 7a3.2 3.2 0 0 0 6 0z"/>',
    chat: '<path d="M20 14.5a2 2 0 0 1-2 2H8l-4 3.5V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z"/>',
    send: '<path d="M21 3 10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    book: '<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5zM20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5z"/>',
    bookmark: '<path d="M7 3.5h10v17l-5-3.5-5 3.5z"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    copy: '<path d="M9 9h10v11H9zM5 15V4h10"/>',
    stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    logout: '<path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 8l-4 4 4 4M6 12h10"/>',
    route: '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.5 6H15a3 3 0 0 1 0 6H9a3 3 0 0 0 0 6h6.5"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    gavel: '<path d="m14 4 6 6M11 7l6 6M12.5 5.5l-5 5M18.5 11.5l-5 5M10 13l-6.5 6.5"/>',
    scroll: '<path d="M8 4h11v13a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-1h11v1a3 3 0 0 0 3 3M8 4a2.5 2.5 0 0 0-2.5 2.5V16M11 8h5M11 11.5h5"/>',
    seal: '<circle cx="12" cy="9" r="5.5"/><path d="m9 13.8-1.5 6.7L12 18l4.5 2.5-1.5-6.7"/>'
  };
  const ic = (n) => '<span class="ic" data-j="' + n + '"></span>';

  const convs = [
    ["Signature électronique au Maroc", "Analyse détaillée · 4 sources", "14:05"],
    ["Clause de non-concurrence", "Synthèse · 3 sources", "11:42"],
    ["Licenciement pour faute grave", "Analyse détaillée · 6 sources", "hier"],
    ["Bail commercial et renouvellement", "Synthèse · 2 sources", "hier"],
    ["Pénalités de retard dans un marché", "Analyse détaillée · 5 sources", "12 déc."],
    ["Protection des données personnelles", "Synthèse · 3 sources", "11 déc."],
    ["Prescription en matière commerciale", "Synthèse · 2 sources", "10 déc."],
    ["Rédiger un article de confidentialité", "Analyse détaillée · 4 sources", "9 déc."],
    ["Force majeure et résiliation", "Synthèse · 3 sources", "8 déc."],
    ["Cession de créance : formalités", "Synthèse · 2 sources", "5 déc."]
  ];

  document.querySelectorAll(".jtop").forEach(function (el) {
    const light = el.closest(".jw").classList.contains("light");
    el.innerHTML =
      '<div class="logo"><span class="mk">' + ic("scale") + '</span>Assistant juridique<small>droit marocain</small></div>' +
      '<div class="acts"><span class="sq">' + ic(light ? "moon" : "sun") + '</span><span class="sq">' + ic("logout") + '</span>' +
      '<span class="who"><span class="av">SB</span>S. Benali</span></div>';
  });

  document.querySelectorAll("aside.jconv[data-on]").forEach(function (el) {
    const on = Number(el.dataset.on);
    el.innerHTML =
      '<div class="new">' + ic("plus") + 'Nouvelle conversation</div>' +
      '<div class="lbl">Récentes</div>' +
      convs.map(function (c, i) {
        return '<div class="it' + (i === on ? " on" : "") + '">' + ic("chat") + '<div><b>' + c[0] + '</b><small>' + c[1] + '</small></div><time>' + c[2] + '</time></div>';
      }).join("") +
      '<div class="foot"><i></i>Moteur juridique disponible</div>';
  });

  document.querySelectorAll("[data-j]").forEach(function (n) {
    n.classList.add("ic");
    n.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + (J[n.dataset.j] || "") + "</svg>";
  });
})();
