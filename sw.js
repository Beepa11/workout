// This file makes the app work with no internet.
// It keeps a copy of every file on the phone and opens the app from that copy.
// Each time you open the app online, it quietly fetches fresh copies, so
// changes you upload show up the NEXT time you open the app, or when you tap Reload.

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
// Returns true when something changed since last time.
let running = null; // so two downloads never run at once
function saveFreshCopies() {
  running = running || download().finally(() => { running = null; });
  return running;
}
async function download() {
  const responses = await Promise.all(FILES.map((file) => fetch(file, { cache: "no-cache" })));
  if (responses.some((response) => !response.ok)) throw new Error("A file did not download");
  const cache = await caches.open(CACHE);
  const changed = await Promise.all(FILES.map(async (file, i) => {
    const old = await cache.match(file);
    return Boolean(old) && !sameBytes(await old.arrayBuffer(), await responses[i].clone().arrayBuffer());
  }));
  await Promise.all(FILES.map((file, i) => cache.put(file, responses[i])));
  if (!changed.includes(true)) return false;
  await tell("updated");
  return true;
}

function sameBytes(a, b) {
  if (a.byteLength !== b.byteLength) return false;
  const x = new Uint8Array(a), y = new Uint8Array(b);
  return x.every((value, i) => value === y[i]);
}

// Send a word to every open copy of the app.
async function tell(word) {
  for (const client of await self.clients.matchAll({ includeUncontrolled: true })) client.postMessage(word);
}

// The "Check for an update" button in Settings.
self.addEventListener("message", (event) => {
  if (event.data !== "check") return;
  event.waitUntil(saveFreshCopies().then((changed) => (changed ? null : tell("same")), () => tell("failed")));
});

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
