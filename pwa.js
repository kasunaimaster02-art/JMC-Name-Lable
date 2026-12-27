/* Install button + offline support */
(function () {
  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }
  var btn = document.getElementById('btnInstall');
  var promptEvent = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    promptEvent = e;
    if (btn) btn.hidden = false;
  });
  window.addEventListener('appinstalled', function () {
    if (btn) btn.hidden = true;
  });
  if (btn) btn.addEventListener('click', function () {
    if (!promptEvent) return;
    promptEvent.prompt();
    promptEvent = null;
    btn.hidden = true;
  });
})();
