import { clientsClaim } from 'workbox-core';
import { createHandlerBoundToURL, precacheAndRoute } from 'workbox-precaching';
import { registerRoute } from 'workbox-routing';
import { CacheFirst } from 'workbox-strategies';
import { CacheableResponsePlugin } from 'workbox-cacheable-response';
import { ExpirationPlugin } from 'workbox-expiration';

// This clientsClaim() should be at the top level
// of your service worker, not inside of, e.g.,
// an event handler.
clientsClaim();

/*When you use injectManifest, you're responsible
for wiring up precaching logic. When injectManifest
examines your input service worker, it looks
for a special self.__WB_MANIFEST variable and
replaces it with the precache manifest (list of URLS to cache). If this
variable isn't present, injectManifest will throw an error.*/
precacheAndRoute(self.__WB_MANIFEST);

//shared variables
const maxAgeOneMonth = 60 * 60 * 24 * 30;

/************** redirect routes to index.html **************/
// Set up App Shell-style routing, so that all navigation requests
// are fulfilled with your index.html shell. Learn more at
// https://developers.google.com/web/fundamentals/architecture/app-shell
const fileExtensionRegexp = new RegExp('/[^/?]+\\.[^/]+$');
registerRoute(
  // Return false to exempt requests from being fulfilled by index.html.
  ({ request, url }) => {
    // If this isn't a navigation, skip.
    if (request.mode !== 'navigate') {
      return false;
    }

    // If this is a URL that starts with /_, skip.
    if (url.pathname.startsWith('/_')) {
      return false;
    }

    // If this looks like a URL for a resource, because it contains // a file extension, skip.
    if (url.pathname.match(fileExtensionRegexp)) {
      return false;
    }

    // Return true to signal that we want to use the handler.
    return true;
  },
  createHandlerBoundToURL(`${self.location.origin}/index.html`)
);

/************** cache images **************/
const imagesMaxEntries = 60,
  imagesCacheName = 'images';

// light and dark mandalas share a name apart from the theme prefix (lightAbout / darkAbout, lightLeft / left)
const getMandalaName = (url) =>
  url.pathname.includes('/mandala/')
    ? url.pathname
        .split('/')
        .pop()
        .split('.')[0]
        .replace(/^(light|dark)/, '')
        .toLowerCase()
    : null;

// offline, only the first theme's mandalas are cached: answer a switched theme's request with those
const otherThemeMandalaFallback = {
  handlerDidError: async ({ request }) => {
    const mandalaName = getMandalaName(new URL(request.url));

    if (!mandalaName) return undefined;

    const cache = await caches.open(imagesCacheName),
      cachedRequest = (await cache.keys()).find(
        ({ url }) => getMandalaName(new URL(url)) === mandalaName
      );

    return cachedRequest ? cache.match(cachedRequest) : undefined;
  },
};

registerRoute(
  // urls sent to cache by the page carry no destination, so images are also matched by extension
  ({ request, url }) =>
    url.origin === self.location.origin &&
    (request.destination === 'image' || /\.(webp|svg|png|jpe?g|gif|ico)$/.test(url.pathname)),
  new CacheFirst({
    cacheName: imagesCacheName,
    plugins: [
      otherThemeMandalaFallback,
      new CacheableResponsePlugin({
        statuses: [0, 200],
      }),
      new ExpirationPlugin({
        maxAgeSeconds: maxAgeOneMonth,
        maxEntries: imagesMaxEntries,
      }),
    ],
  })
);

/************** skipWaiting **************/
// This allows the web app to trigger skipWaiting via
// registration.waiting.postMessage({type: 'SKIP_WAITING'})
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});
