import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { PATH_LOGIN, PATH_LOGIN_FAILED, PATH_SETTINGS } from './constants/routes';
import { RequireAuth } from './components/RequireAuth';
import { LoginFailedPage } from './pages/LoginFailedPage';
import { LoginPage } from './pages/LoginPage';
import { AppLayout } from './layouts/AppLayout';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { SettingsPage } from './pages/SettingsPage';

export const router = createBrowserRouter([
  {
    path: PATH_LOGIN,
    element: <LoginPage />,
  },
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { path: PATH_LOGIN_FAILED, element: <LoginFailedPage /> },
      {
        element: <RequireAuth />,
        children: [
          { index: true, element: <HomePage /> },
          { path: PATH_SETTINGS, element: <SettingsPage /> },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
