/* The site moved to /LevelUp/. This retires the worker that browsers kept for the old address. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.registration.unregister()));
