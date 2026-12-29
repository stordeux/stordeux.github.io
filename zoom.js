// Clic sur une image d'une figure : l'image s'affiche en plein écran.
// Échap, un clic ou le bouton de fermeture la referment.
(function () {
  var fond = null;
  function fermer() {
    if (!fond) return;
    if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
    fond.remove(); fond = null;
    document.body.style.overflow = '';
  }
  function ouvrir(img) {
    fond = document.createElement('div');
    fond.setAttribute('role', 'dialog');
    fond.setAttribute('aria-label', img.alt || '');
    fond.style.cssText = 'position:fixed;inset:0;z-index:1000;background:rgba(0,0,0,.92);display:flex;align-items:center;justify-content:center;cursor:zoom-out';
    var grande = document.createElement('img');
    grande.src = img.currentSrc || img.src;
    grande.alt = img.alt || '';
    grande.style.cssText = 'max-width:100vw;max-height:100vh;width:auto;height:auto;object-fit:contain;background:#fff';
    var croix = document.createElement('button');
    croix.type = 'button';
    croix.textContent = '×';
    croix.setAttribute('aria-label', document.documentElement.lang === 'en' ? 'Close' : 'Fermer');
    croix.style.cssText = 'position:absolute;top:12px;right:16px;font-size:32px;line-height:1;color:#fff;background:rgba(255,255,255,.15);border:0;border-radius:50%;width:44px;height:44px;cursor:pointer';
    fond.appendChild(grande); fond.appendChild(croix);
    fond.addEventListener('click', fermer);
    document.body.appendChild(fond);
    document.body.style.overflow = 'hidden';
    croix.focus();
    if (fond.requestFullscreen) fond.requestFullscreen().catch(function () {});
  }
  document.addEventListener('click', function (e) {
    var img = e.target.closest && e.target.closest('.video-card img');
    if (!img || img.closest('a')) return;
    e.preventDefault();
    ouvrir(img);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fermer(); });
  document.addEventListener('fullscreenchange', function () { if (!document.fullscreenElement && fond) fermer(); });
  var st = document.createElement('style');
  st.textContent = '.video-card img{cursor:zoom-in}';
  document.head.appendChild(st);
})();
