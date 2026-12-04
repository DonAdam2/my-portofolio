import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes } from 'react-router-dom';
//constants
import { routes } from '@/js/routing/routesConfig';

const NotFoundPage = lazy(() => import('@/js/containers/pages/NotFoundPage'));

const App = () => {
  useEffect(() => {
    const preloadImages = () => {
      const mandalaPaths = require.context('@/public/assets/images/mandala', true, /\.(svg|webp)$/),
        isLightTheme = document.documentElement.dataset.theme === 'light';
      // only preload the mandalas of the active theme (light ones are prefixed with "light"),
      // the service worker caches them at runtime, so the active theme also works offline
      mandalaPaths
        .keys()
        .filter((key) => key.split('/').pop().startsWith('light') === isLightTheme)
        .forEach((key) => {
          const img = new Image();
          img.src = mandalaPaths(key);
        });
    };

    if ('requestIdleCallback' in window) {
      const id = requestIdleCallback(preloadImages);
      return () => cancelIdleCallback(id);
    } else {
      const id = setTimeout(preloadImages, 3000);
      return () => clearTimeout(id);
    }
  }, []);

  return (
    <Suspense>
      <Routes>
        {routes.map(({ path, element }) => (
          <Route key={path} path={path} element={element} />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
};

export default App;
