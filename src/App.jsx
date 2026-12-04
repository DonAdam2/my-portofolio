import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
//constants
import { routes } from '@/js/routing/routesConfig';

const NotFoundPage = lazy(() => import('@/js/containers/pages/NotFoundPage'));

const App = () => (
  <Suspense>
    <Routes>
      {routes.map(({ path, element }) => (
        <Route key={path} path={path} element={element} />
      ))}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  </Suspense>
);

export default App;
