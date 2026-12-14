// Shared sidebar for the Assistant Contrat screens: <aside class="side" data-side="N"> (N = active item)
(function () {
  const items = [
    ["home", "Tableau de bord"],
    ["sparkles", "Nouveau contrat"],
    ["doc", "Contrats", "24"],
    ["layers", "Modèles"],
    ["shield", "Décisions IA", "7"],
    ["dag", "Flux & statuts"]
  ];
  document.querySelectorAll("aside.side[data-side]").forEach(function (el) {
    const on = Number(el.dataset.side);
    el.innerHTML =
      '<div class="brand"><span class="mark"><svg class="ic" viewBox="0 0 24 24" style="width:19px;height:19px;fill:none;stroke:#fff;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round"><path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3v5h5M8.8 14.2l2.2 2.2 4.3-4.3"/></svg></span><div><b>Assistant Contrat</b><span>Direction juridique</span></div></div>' +
      '<div class="sec">CONTRATS</div>' +
      items.map(function (it, i) {
        return '<div class="nav' + (i === on ? " on" : "") + '"><span data-i="' + it[0] + '"></span>' + it[1] + (it[2] ? '<span class="count">' + it[2] + "</span>" : "") + "</div>";
      }).join("") +
      '<div class="sec">ADMINISTRATION</div>' +
      '<div class="nav"><span data-i="users"></span>Utilisateurs</div>' +
      '<div class="nav"><span data-i="settings"></span>Paramètres</div>' +
      '<div class="me"><span class="av">SB</span><div><b style="display:block;color:#fff">S. Benali</b><span style="opacity:.7">Juriste</span></div></div>';
    // icons were already replaced by base.js before this ran: replace the new ones too
    el.querySelectorAll("[data-i]").forEach(function (n) {
      n.classList.add("ic");
      n.innerHTML = window.__icon ? window.__icon(n.dataset.i) : "";
    });
  });
})();
