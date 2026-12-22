// Onglets : l'ancre de l'URL (#publications…) choisit l'onglet affiché.
// Les liens restent partageables et le bouton « retour » du navigateur fonctionne.
(function () {
  var panels = document.querySelectorAll('[data-tab]');
  var links = document.querySelectorAll('.menu a');
  // Onglets regroupés (2026-12-13) : l'onglet du menu couvre plusieurs sous-onglets, choisis par une rangée de pastilles
  var GROUPS = {
    recherche: [['publications', 'Publications', 'Publications'], ['exposes', 'Exposés', 'Talks'], ['encadrement', 'Encadrement', 'Students']],
    jeunepublic: [['jeune-public', 'Mes apps', 'My apps'], ['ressources', 'Ressources extérieures', 'External resources'], ['instituts', 'Histoire des instituts', 'History of the institutes']],
    calcul: [['methodes', 'Méthodes', 'Methods'], ['cas', 'Cas de calcul', 'Case studies'], ['codes', 'Codes', 'Codes']]
  };
  var groupOf = {};
  Object.keys(GROUPS).forEach(function (g) {
    GROUPS[g].forEach(function (s) {
      groupOf[s[0]] = g;
      var sec = document.querySelector('section[data-tab="' + s[0] + '"]');
      if (!sec) return;
      var bar = document.createElement('nav');
      bar.className = 'subtabs';
      bar.innerHTML = GROUPS[g].map(function (x) {
        return '<a href="#' + x[0] + '"' + (x[0] === s[0] ? ' class="active" aria-current="page"' : '') +
          '><span data-l="fr">' + x[1] + '</span><span data-l="en">' + x[2] + '</span></a>';
      }).join('');
      var h2 = sec.querySelector('h2');
      if (h2) h2.insertAdjacentElement('afterend', bar); else sec.insertBefore(bar, sec.firstChild);
    });
  });

  function tabOf(hash) {
    var id = (hash || '').replace('#', '');
    var el = id && document.getElementById(id);
    // Une ancre interne (#recherche, #contact) ouvre l'onglet qui la contient
    return (el && el.closest('[data-tab]') && el.closest('[data-tab]').getAttribute('data-tab')) || 'accueil';
  }

  function show() {
    var tab = tabOf(location.hash);
    panels.forEach(function (p) { p.classList.toggle('on', p.getAttribute('data-tab') === tab); });
    // Les vidéos d'un onglet masqué au chargement ne démarrent pas toujours seules
    document.querySelectorAll('[data-tab] video').forEach(function (v) {
      if (v.closest('[data-tab]').classList.contains('on')) {
        var p = v.play(); if (p && p.catch) p.catch(function () {});
      } else { v.pause(); }
    });
    links.forEach(function (a) {
      var on = a.getAttribute('href') === '#' + tab || (a.getAttribute('data-group') && a.getAttribute('data-group') === groupOf[tab]);
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    var target = location.hash && document.getElementById(location.hash.slice(1));
    // Sous-pages de l'onglet Cas (2026-12-14) : #cas montre les cartes, #cas-bennu (ou une ancre dedans) un seul cas
    var sous = target && target.closest('.souspage');
    document.querySelectorAll('.souspage').forEach(function (p) { p.hidden = p !== sous; });
    document.querySelectorAll('section[data-tab="cas"] .realisations, section[data-tab="cas"] .cas-intro').forEach(function (g) { g.hidden = !!sous; });
    document.querySelectorAll('.souspage video').forEach(function (v) {
      if (v.closest('.souspage') === sous) { var q = v.play(); if (q && q.catch) q.catch(function () {}); } else v.pause();
    });
    if (target && target !== sous && target.getAttribute('data-tab') !== tab) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', show);
  show();
})();
