import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { AppLayout } from './layouts/AppLayout';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { NotebookSectionPage } from './pages/NotebookSectionPage';
import { NotebookYearPage } from './pages/NotebookYearPage';
import { SettingsPage } from './pages/SettingsPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'settings', element: <SettingsPage /> },
      { path: 'notebook/:year', element: <NotebookYearPage /> },
      { path: 'notebook/:year/month', element: <NotebookSectionPage title="Month" /> },
      { path: 'notebook/:year/day', element: <NotebookSectionPage title="Day" /> },
      { path: 'notebook/:year/goals', element: <NotebookSectionPage title="Goals" /> },
      { path: 'notebook/:year/books', element: <NotebookSectionPage title="Books" /> },
      { path: 'notebook/:year/balance', element: <NotebookSectionPage title="Balance" /> },
      {
        path: 'notebook/:year/movies-dreams',
        element: <NotebookSectionPage title="Movies & Dreams" />,
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
