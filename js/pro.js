// /pro — Watabook Pro for Android is sold in the shared DevAndRepair store
// (devandrepair.com/store/watabook, payments by Paddle). This page only links there.
//
// On preview branches (*.pages.dev) the links go to the store's preview branch,
// which uses the Paddle sandbox, so nothing real is charged while testing.
(function () {
  'use strict';

  var LIVE_HOST = 'watabook.devandrepair.com';
  var STORE = 'https://devandrepair.com/store/watabook';
  var STORE_PREVIEW = 'https://store.devandrepair-com.pages.dev/store/watabook';

  if (location.hostname === LIVE_HOST) return;

  var links = document.querySelectorAll('a[data-store]');
  for (var i = 0; i < links.length; i++) {
    var href = links[i].getAttribute('href') || '';
    if (href.indexOf(STORE) === 0) links[i].setAttribute('href', STORE_PREVIEW + href.slice(STORE.length));
  }
})();
