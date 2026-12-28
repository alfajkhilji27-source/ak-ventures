/* AK Ventures — lightweight PWA service worker (free, zero dependencies) */
'use strict';

var CACHE = 'ak-ventures-v1';
var SHELL = [
  './',
  './index.html',
  './style.css',
  './luxury.css',
  './script.js',
  './ak-xp.js',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png'
];

var BYPASS_HOSTS = [
  'supabase.co',
  'tradingview.com',
  'googletagmanager.com',
  'google-analytics.com',
  'translate.google.com',
  'translate.googleapis.com',
  'formsubmit.co',
  'hits.sh',
  'cdn.jsdelivr.net'
];

function shouldBypass(url) {
  if (url.origin !== self.location.origin) return true;
  var host = url.hostname.toLowerCase();
  for (var i = 0; i < BYPASS_HOSTS.length; i++) {
    if (host === BYPASS_HOSTS[i] || host.endsWith('.' + BYPASS_HOSTS[i])) return true;
  }
  return false;
}

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return Promise.all(
        SHELL.map(function (asset) {
          return cache.add(asset).catch(function () {});
        })
      );
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.map(function (k) {
          return k !== CACHE ? caches.delete(k) : null;
        })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;

  var url;
  try {
    url = new URL(req.url);
  } catch (e) {
    return;
  }
  if (shouldBypass(url)) return;

  var isHtml = req.mode === 'navigate' ||
    (req.headers.get('accept') || '').indexOf('text/html') !== -1 ||
    url.pathname.endsWith('.html') ||
    url.pathname.endsWith('/');

  if (isHtml) {
    event.respondWith(
      fetch(req).then(function (res) {
        if (res && res.ok && res.type === 'basic') {
          var copy = res.clone();
          caches.open(CACHE).then(function (cache) {
            cache.put(req, copy).catch(function () {});
          });
        }
        return res;
      }).catch(function () {
        return caches.match(req).then(function (cached) {
          if (cached) return cached;
          return caches.match('./index.html').then(function (home) {
            if (home) return home;
            return new Response(
              '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Offline | AK Ventures</title><style>body{background:#070707;color:#f5f1e6;font-family:Georgia,serif;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;padding:24px;text-align:center}div{max-width:420px;border:1px solid #d4af37;border-radius:20px;padding:32px;background:#12100b}h1{color:#f5d576;margin:0 0 12px}p{color:#bdb4a1;font-family:Arial,sans-serif;line-height:1.6}a{display:inline-block;margin-top:16px;padding:12px 24px;border-radius:999px;background:#d4af37;color:#141005;text-decoration:none;font-family:Arial,sans-serif;font-weight:bold}</style></head><body><div><h1>You are offline</h1><p>Please check your internet connection to open the latest AK Ventures update.</p><a href="./index.html">Try Again</a></div></body></html>',
              { headers: { 'Content-Type': 'text/html; charset=utf-8' } }
            );
          });
        });
      })
    );
    return;
  }

  // Stale-while-revalidate for same-origin static assets
  event.respondWith(
    caches.match(req).then(function (cached) {
      var network = fetch(req).then(function (res) {
        if (res && res.ok && res.type === 'basic') {
          var copy = res.clone();
          caches.open(CACHE).then(function (cache) {
            cache.put(req, copy).catch(function () {});
          });
        }
        return res;
      }).catch(function () {
        return cached;
      });
      return cached || network;
    })
  );
});
