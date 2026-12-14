const CACHE_NAME = 'pulse-bleweb-cache';
const PRECACHE = [
    "/",
    "/index.html",
    "/site-light.webmanifest",
    "/site-dark.webmanifest",
    "/favicon-light.svg",
    "/favicon-dark.svg",
    "/favicon-light-16.png",
    "/favicon-dark-16.png",
    "/favicon-light-32.png",
    "/favicon-dark-32.png",
    "/favicon-light-48.png",
    "/favicon-dark-48.png",
    "/favicon.ico",
    "/apple-touch-icon-light.png",
    "/apple-touch-icon-dark.png",
    "/icon-light-192.png",
    "/icon-dark-192.png",
    "/icon-light-512.png",
    "/icon-dark-512.png",
    "/safari-pinned-tab.svg"
];
const PRECACHE_SET = new Set(PRECACHE);

self.addEventListener('install', (event) => {
    event.waitUntil((async () => {
        const cache = await caches.open(CACHE_NAME);
        await Promise.all(PRECACHE.map(async (path) => {
            const response = await fetch(new Request(path, { cache: 'reload' }));
            if (!response.ok) throw new Error(`Unable to cache ${path}`);
            await cache.put(path, response.clone());
        }));
        await self.skipWaiting();
    })());
});

self.addEventListener('activate', (event) => {
    event.waitUntil((async () => {
        const names = await caches.keys();
        await Promise.all(names.filter((name) => name !== CACHE_NAME).map((name) => caches.delete(name)));

        const cache = await caches.open(CACHE_NAME);
        const keys = await cache.keys();
        await Promise.all(keys.map((request) => {
            const path = new URL(request.url).pathname;
            return PRECACHE_SET.has(path) ? Promise.resolve() : cache.delete(request);
        }));

        await self.clients.claim();
    })());
});

self.addEventListener('fetch', (event) => {
    const request = event.request;
    if (request.method !== 'GET') return;

    const url = new URL(request.url);
    if (url.origin !== self.location.origin) return;

    if (request.mode === 'navigate') {
        event.respondWith(networkFirst(request, '/index.html'));
        return;
    }

    if (PRECACHE_SET.has(url.pathname)) {
        event.respondWith(cacheThenRefresh(event, request));
        return;
    }

    event.respondWith(networkFirst(request));
});

async function cacheThenRefresh(event, request) {
    const cached = await caches.match(request, { ignoreSearch: true });
    const refresh = fetchAndStore(request);
    if (cached) {
        event.waitUntil(refresh.catch(() => undefined));
        return cached;
    }
    try {
        return await refresh;
    } catch (error) {
        return offlineResponse();
    }
}

async function fetchAndStore(request) {
    const response = await fetch(new Request(request, { cache: 'no-cache' }));
    if (response && response.ok) {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(request, response.clone());
    }
    return response;
}

async function networkFirst(request, fallbackPath) {
    try {
        const response = await fetch(new Request(request, { cache: 'no-cache' }));
        if (response && response.ok) {
            const cache = await caches.open(CACHE_NAME);
            await cache.put(request, response.clone());
        }
        return response;
    } catch (error) {
        const cached = await caches.match(request, { ignoreSearch: true });
        if (cached) return cached;
        if (fallbackPath) {
            const fallback = await caches.match(fallbackPath, { ignoreSearch: true });
            if (fallback) return fallback;
        }
        return offlineResponse();
    }
}

function offlineResponse() {
    return new Response('Offline', {
        status: 503,
        statusText: 'Offline',
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
    });
}
