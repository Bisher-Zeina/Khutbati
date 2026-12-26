'use strict';
// Pre-caches the app files, then keeps them fresh whenever a connection exists, so the app opens offline.
const CACHE = 'khutbati-1.0.26';
const FILES = [".last_build_id", "assets/AssetManifest.bin", "assets/AssetManifest.bin.json", "assets/FontManifest.json", "assets/NOTICES", "assets/assets/data/daily.json", "assets/assets/data/data.json", "assets/assets/data/hadiths.json", "assets/assets/data/scholars.json", "assets/assets/data/sources.txt", "assets/assets/data/titles.json", "assets/assets/data/unwan.json", "assets/assets/data/unwan_version.json", "assets/assets/data/whatsnew.json", "assets/assets/fonts/Almarai-Bold.ttf", "assets/assets/fonts/Almarai-Regular.ttf", "assets/assets/fonts/Amiri-Bold.ttf", "assets/assets/fonts/Amiri-Regular.ttf", "assets/assets/fonts/IBMPlexSansArabic-Bold.ttf", "assets/assets/fonts/IBMPlexSansArabic-Regular.ttf", "assets/assets/fonts/NotoNaskhArabic-var.ttf", "assets/assets/fonts/NotoSansArabic-var.ttf", "assets/assets/fonts/ScheherazadeNew-Bold.ttf", "assets/assets/fonts/ScheherazadeNew-Regular.ttf", "assets/assets/fonts/Tajawal-Bold.ttf", "assets/assets/fonts/Tajawal-Regular.ttf", "assets/assets/icon.png", "assets/assets/sfx/b01.wav", "assets/assets/sfx/b02.wav", "assets/assets/sfx/b03.wav", "assets/assets/sfx/b04.wav", "assets/assets/sfx/b05.wav", "assets/assets/sfx/b06.wav", "assets/assets/sfx/b07.wav", "assets/assets/sfx/b08.wav", "assets/assets/sfx/b09.wav", "assets/assets/sfx/b10.wav", "assets/assets/sfx/b11.wav", "assets/assets/sfx/b12.wav", "assets/assets/sfx/b13.wav", "assets/assets/sfx/bubble.wav", "assets/assets/sfx/del.wav", "assets/assets/sfx/k_del.wav", "assets/assets/sfx/k_ok.wav", "assets/assets/sfx/k_tap.wav", "assets/assets/sfx/ok.wav", "assets/assets/sfx/open.wav", "assets/assets/sfx/soft.wav", "assets/assets/sfx/tap.wav", "assets/fonts/MaterialIcons-Regular.otf", "assets/fonts/fallback/Roboto-Regular.ttf", "assets/packages/cupertino_icons/assets/CupertinoIcons.ttf", "assets/packages/material_ui/shaders/ink_sparkle.frag", "assets/packages/mushaf_text/assets/mushaf/basmala_dark.png", "assets/packages/mushaf_text/assets/mushaf/basmala_light.png", "assets/packages/mushaf_text/assets/mushaf/hafs.tsv", "assets/packages/mushaf_text/assets/mushaf/layout.txt", "assets/packages/mushaf_text/assets/mushaf/orn.ttf", "assets/packages/mushaf_text/assets/mushaf/uthmanic_hafs.ttf", "assets/shaders/ink_sparkle.frag", "assets/shaders/stretch_effect.frag", "canvaskit/canvaskit.js", "canvaskit/canvaskit.js.symbols", "canvaskit/canvaskit.wasm", "canvaskit/chromium/canvaskit.js", "canvaskit/chromium/canvaskit.js.symbols", "canvaskit/chromium/canvaskit.wasm", "canvaskit/skwasm.js", "canvaskit/skwasm.js.symbols", "canvaskit/skwasm.wasm", "canvaskit/skwasm_heavy.js", "canvaskit/skwasm_heavy.js.symbols", "canvaskit/skwasm_heavy.wasm", "canvaskit/webparagraph/canvaskit.js", "canvaskit/webparagraph/canvaskit.js.symbols", "canvaskit/webparagraph/canvaskit.wasm", "canvaskit/wimp.js", "canvaskit/wimp.js.symbols", "canvaskit/wimp.wasm", "favicon.png", "flutter.js", "flutter_bootstrap.js", "icons/Icon-192.png", "icons/Icon-512.png", "icons/Icon-maskable-192.png", "icons/Icon-maskable-512.png", "icons/apple-touch-icon.png", "index.html", "main.dart.js", "manifest.json", "sqflite_sw.js", "sqlite3.wasm"];
self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.all(['./'].concat(FILES).map(async (f) => {
      try { await cache.add(new Request(f, { cache: 'reload' })); } catch (e) {}
    }));
    self.skipWaiting();
  })());
});
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (u.origin !== location.origin) return;
  if (/assets\/assets\/(lib|tafsir)\/part_/.test(u.pathname)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const net = await fetch(req);
      if (net && net.ok) cache.put(req, net.clone());
      return net;
    } catch (err) {
      const hit = await cache.match(req, { ignoreSearch: true });
      if (hit) return hit;
      throw err;
    }
  })());
});
