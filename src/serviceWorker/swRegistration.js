import { Workbox } from 'workbox-window';

const CACHEABLE_ASSET = /\.(webp|svg|png|jpe?g|gif|ico)(\?|$)/;

// the mandalas further down the page load lazily, so the worker fetches the active theme's
// ones itself (light files are prefixed with "light") and the whole page works offline
const getActiveThemeMandalaUrls = () => {
  const mandalaPaths = require.context('@/public/assets/images/mandala', true, /\.(svg|webp)$/),
    isLightTheme = document.documentElement.dataset.theme === 'light';

  return mandalaPaths
    .keys()
    .filter((key) => key.split('/').pop().startsWith('light') === isLightTheme)
    .map((key) => new URL(mandalaPaths(key), window.location.origin).href);
};

// the first visit loads images before the service worker controls the page,
// so ask it to cache them, or the page would only work offline from the second visit
const cacheLoadedAssets = (wb) => {
  const loadedAssetUrls = performance
    .getEntriesByType('resource')
    .map(({ name }) => name)
    .filter((url) => CACHEABLE_ASSET.test(url));

  wb.messageSW({
    type: 'CACHE_URLS',
    payload: { urlsToCache: [...new Set([...loadedAssetUrls, ...getActiveThemeMandalaUrls()])] },
  });
};

export default async function registerServiceWorker() {
  if (process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator) {
    const wb = new Workbox('serviceWorker.js');

    // a new deploy waits until every tab closes, so activate it at once and reload into it,
    // otherwise returning visitors keep seeing the old cached site
    wb.addEventListener('waiting', () => wb.messageSkipWaiting());
    // isExternal: the new worker was found later on, or this tab installed the first one
    wb.addEventListener('controlling', ({ isUpdate, isExternal }) => {
      if (isUpdate || isExternal) window.location.reload();
      else cacheLoadedAssets(wb);
    });

    await wb.register();

    if (navigator.serviceWorker.controller) cacheLoadedAssets(wb);
  }
}
