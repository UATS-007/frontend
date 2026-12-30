import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { PATH_LOGIN, PATH_LOGIN_FAILED, PATH_SETTINGS } from './constants/routes';
import { RequireAuth } from './components/RequireAuth';
import { LoginFailedPage, LoginPage, HomePage, NotFoundPage, SettingsPage } from '@/pages';
import { AppLayout } from './layouts/AppLayout';

export const router = createBrowserRouter([
  {
    path: PATH_LOGIN,
    element: <LoginPage />,
  },
  {
    path: '/', //PATH_HOME
    element: <AppLayout />,
    children: [
      { path: PATH_LOGIN_FAILED, element: <LoginFailedPage /> },
      {
        element: <RequireAuth />,
        children: [
          { index: true, element: <HomePage /> },
          { path: PATH_SETTINGS, element: <SettingsPage /> },
        ],
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
