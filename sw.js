// This file makes the app work with no internet.
// It keeps a copy of every file on the phone and opens the app from that copy.
// Each time you open the app online, it quietly fetches fresh copies, so
// changes you upload show up the NEXT time you open the app.

const CACHE = "workout-logger-files";
const FILES = [
  "./",
  "style.css",
  "plan.js",
  "exercises.js",
  "pixels.js",
  "app.js",
  "art/aseprite-font.woff2",
  "art/dark-button.png",
  "art/dark-done.png",
  "art/dark-field.png",
  "art/dark-main.png",
  "art/dark-panel.png",
  "art/dark-pressed.png",
  "art/dark-tab-on.png",
  "art/dark-tab.png",
  "art/dark-title.png",
  "art/light-button.png",
  "art/light-done.png",
  "art/light-field.png",
  "art/light-main.png",
  "art/light-panel.png",
  "art/light-pressed.png",
  "art/light-tab-on.png",
  "art/light-tab.png",
  "art/light-title.png",
  "art/tick.png",
  "manifest.json",
  "icon-192.png",
  "icon-512.png",
  "icon-maskable.png",
];

// Download every file first, then save them all together. If any download
// fails, nothing is saved, so old and new files never get mixed up.
async function saveFreshCopies() {
  const responses = await Promise.all(FILES.map((file) => fetch(file, { cache: "no-cache" })));
  if (responses.some((response) => !response.ok)) throw new Error("A file did not download");
  const cache = await caches.open(CACHE);
  await Promise.all(FILES.map((file, i) => cache.put(file, responses[i])));
}

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(saveFreshCopies());
});

self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || !request.url.startsWith(self.registration.scope)) return;

  const openingApp = request.mode === "navigate";
  event.respondWith(
    caches.open(CACHE)
      .then((cache) => cache.match(openingApp ? "./" : request, { ignoreSearch: true }))
      .then((saved) => saved || fetch(request))
  );

  if (openingApp) {
    // Wait a few seconds so the app finishes opening first.
    event.waitUntil(
      new Promise((done) => setTimeout(done, 3000)).then(saveFreshCopies).catch(() => {})
    );
  }
});
