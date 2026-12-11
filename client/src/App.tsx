import { createBrowserRouter, Outlet, RouterProvider } from 'react-router-dom';

import Footer from '@/components/footer';
import Header from '@/components/header';
import { Spinner } from '@/components/ui/spinner';
import AdminLayout from '@/layout/admin-layout';
import AuthLayout from '@/layout/auth-layout';
import Home from '@/pages/home';

function AppShell() {
  return (
    <div className='flex min-h-screen flex-col'>
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
}

const router = createBrowserRouter([
  {
    element: <AppShell />,
    HydrateFallback: LoadingScreen,
    children: [
      {
        path: '/',
        element: <AuthLayout />,
        children: [
          { index: true, element: <Home /> },
          {
            path: 'login',
            lazy: async () => ({ Component: (await import('@/pages/login')).default }),
          },
          {
            path: 'register',
            lazy: async () => ({ Component: (await import('@/pages/register')).default }),
          },
          {
            path: 'confirm/:token',
            lazy: async () => ({ Component: (await import('@/pages/confirm-account')).default }),
          },
          {
            path: 'forgot-password',
            lazy: async () => ({ Component: (await import('@/pages/forgot-password')).default }),
          },
          {
            path: 'forgot-password/:token',
            lazy: async () => ({ Component: (await import('@/pages/reset-password')).default }),
          },
          {
            path: 'about',
            lazy: async () => ({ Component: (await import('@/pages/about')).default }),
          },
        ],
      },
      {
        path: '/admin',
        element: <AdminLayout />,
        children: [
          {
            index: true,
            lazy: async () => ({ Component: (await import('@/pages/admin-patients')).default }),
          },
          {
            path: 'profile',
            lazy: async () => ({ Component: (await import('@/pages/edit-profile')).default }),
          },
          {
            path: 'change-password',
            lazy: async () => ({
              Component: (await import('@/pages/change-account-password')).default,
            }),
          },
        ],
      },
    ],
  },
]);

function LoadingScreen() {
  return (
    <div role='status' className='flex min-h-screen items-center justify-center'>
      <Spinner className='size-8 text-sky-500' />
      <span className='sr-only'>Loading APV</span>
    </div>
  );
}

export default function App() {
  return <RouterProvider router={router} />;
}
