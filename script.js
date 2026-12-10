/* ==========================================================
   SUHAIL DUM BIRYANI - script.js (loader)
   Loads the three parts in order: menu-data.js, shop.js, fx.js.
   If anything fails, the loading screen is removed so the
   website is never stuck, and the menu still works.
   ========================================================== */
(function () {
  'use strict';

  var parts = ['menu-data.js', 'shop.js', 'fx.js'];
  var index = 0;

  function showSite() {
    var loader = document.getElementById('loader');
    if (loader) loader.style.display = 'none';
    document.body.classList.remove('is-loading');
    document.documentElement.classList.remove('js');
  }

  function fail(name) {
    showSite();
    if (window.console) console.error('Could not load ' + name);
  }

  function next() {
    if (index >= parts.length) return;
    var name = parts[index++];
    var tag = document.createElement('script');
    tag.src = name + '?v=14';
    tag.onload = next;
    tag.onerror = function () { fail(name); };
    document.body.appendChild(tag);
  }

  window.addEventListener('error', function (e) {
    if (e && e.filename && /(menu-data|shop|fx)\.js/.test(e.filename)) showSite();
  });

  // Safety net: never leave a visitor on the loading screen
  setTimeout(function () {
    var loader = document.getElementById('loader');
    if (loader && loader.style.display !== 'none' && document.body.classList.contains('is-loading')) {
      var pct = parseInt((document.getElementById('loaderCount') || {}).textContent, 10) || 0;
      if (pct < 100 && !(window.SDB && window.SDB.fxReady)) showSite();
    }
  }, 12000);

  next();
})();
