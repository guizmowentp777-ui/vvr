// Service Worker pour My Reality • Chiron Cockpit (Network-First pour mises à jour instantanées)
const CACHE_NAME = 'my-reality-chiron-v190';
const ASSETS_TO_CACHE = [
  './',
  './00_TABLEAU_DE_BORD.html',
  './index.html',
  './styles.css',
  './mobile-responsive.css',
  './mobile-bridge.js',
  './crm.css',
  './expenses.css',
  './expenses.js',
  './sessions.css',
  './sessions.js',
  './vault.css',
  './mission-vie.css',
  './chatbot.css',
  './mathias.css',
  './habit-tracker.css',
  './habit-tracker.js',
  './todo-jira.css',
  './todo-kanban.css',
  './todo-kanban.js',
  './quotes.js',
  './app.js',
  './chatbot.js',
  './devperso-guide.js',
  './devperso-orga.js',
  './devperso-temps.js',
  './devperso-valeur.js',
  './devperso-emotions.js',
  './devperso-focus.js',
  './devperso-disciplines.js',
  './devperso-autonomie.js',
  './devperso-philo.js',
  './devperso-creation.js',
  './devperso-audio-1j.js',
  './devperso-mission.js',
  './devperso-mission-art.js',
  './devperso-mission-ui.js',
  './assets/mission/astral_consciousness.jpg',
  './assets/mission/magnetism_vortex.jpg',
  './assets/mission/welcome_portal.jpg',
  './assets/mission/laws_cover.jpg',
  './assets/mission/hawkins_scale.jpg',
  './devperso.js',
  './crm-packs.js',
  './crm.js',
  './vault-core.js',
  './vault-media.js',
  './vault-secure.js',
  './vault-data.js',
  './mathias-studio.js',
  './mathias.js',
  './forest_game.html',
  './projets/lp-core.js',
  './projets/lp-kit.js',
  './projets/lp-kit.css',
  './projets/lp-templates.js',
  './projets/lp-engine.js',
  './projets/lp-agenda.js',
  './projets/lp-agenda-view.js',
  './projets/lp-agenda-view.css',
  './projets/lp-canvas.js',
  './projets/lp-canvas.css',
  './projets/lp-inspector.js',
  './projets/lp-inspector.css',
  './projets/lp-wizard.js',
  './projets/lp-wizard.css',
  './projets/lp-shell.js',
  './projets/lp-shell.css',
  './assets/tab-icons/agenda.png',
  './assets/tab-icons/cockpit.png',
  './assets/tab-icons/projets.png',
  './assets/tab-icons/services-ia.png',
  './assets/tab-icons/notes.png',
  './logo/my_reality_logo_transparent.png',
  './logo/Gemini_Generated_Image_rr4ih6rr4ih6rr4i.jpg',
  './manifest.json',
  './icon.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(ASSETS_TO_CACHE.map((url) => cache.add(url).catch(() => { })))
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  // Ne jamais intercepter les requêtes cross-origin (HuggingFace GGUF, jsDelivr WASM, Google Fonts, Ollama local)
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
          const copy = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)).catch(() => { });
        }
        return networkResponse;
      })
      .catch(() =>
        caches.match(event.request).then((res) =>
          res || caches.match('./index.html') || caches.match('./00_TABLEAU_DE_BORD.html')
        )
      )
  );
});
