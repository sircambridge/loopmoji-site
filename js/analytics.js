// Counts visits and presses of the download buttons. Nothing for ads: this is made for kids.
// The full app at /app/ has an id of its own, see startWebAnalytics in its main.dart.
(function () {
  var id = document.currentScript.dataset.id;
  // Not while working on the site.
  if (!id || /^(localhost|127\.|\[::1\])/.test(location.hostname)) return;
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
  gtag('js', new Date());
  gtag('config', id, { allow_google_signals: false, allow_ad_personalization_signals: false });
  var script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
  document.head.appendChild(script);
  document.addEventListener('click', function (e) {
    var link = e.target.closest && e.target.closest('a[data-event]');
    if (link) gtag('event', link.dataset.event);
  });
})();
