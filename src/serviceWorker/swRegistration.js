import { Workbox } from 'workbox-window';

const CACHEABLE_ASSET =
  /\.(webp|svg|png|jpe?g|gif|ico|woff2?)(\?|$)|^https:\/\/fonts\.(googleapis|gstatic)\.com\//;

// the first visit loads images and fonts before the service worker controls the page,
// so ask it to cache them, or the page would only work offline from the second visit
const cacheLoadedAssets = (wb) =>
  wb.messageSW({
    type: 'CACHE_URLS',
    payload: {
      urlsToCache: performance
        .getEntriesByType('resource')
        .map(({ name }) => name)
        .filter((url) => CACHEABLE_ASSET.test(url)),
    },
  });

export default async function registerServiceWorker() {
  if (process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator) {
    const wb = new Workbox('serviceWorker.js');

    wb.addEventListener('controlling', () => cacheLoadedAssets(wb));

    await wb.register();

    if (navigator.serviceWorker.controller) cacheLoadedAssets(wb);
  }
}
