import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';

import AdminLayout from '@/layout/admin-layout';
import AuthLayout from '@/layout/auth-layout';
const About = lazy(() => import('@/pages/about'));
const AdminPatients = lazy(() => import('@/pages/admin-patients'));
const Login = lazy(() => import('@/pages/login'));
const ChangeAccountPassword = lazy(() => import('@/pages/change-account-password'));
const ConfirmAccount = lazy(() => import('@/pages/confirm-account'));
const EditProfile = lazy(() => import('@/pages/edit-profile'));
const ForgotPassword = lazy(() => import('@/pages/forgot-password'));
const Register = lazy(() => import('@/pages/register'));
const ResetPassword = lazy(() => import('@/pages/reset-password'));
import { Spinner } from '@/components/ui/spinner';
import Home from '@/pages/home';

export default function App() {
  return (
    <Suspense
      fallback={
        <div className='fixed inset-0 flex items-center justify-center'>
          <Spinner className='size-8 text-sky-500' />
        </div>
      }
    >
      <Routes>
        <Route path='/' element={<AuthLayout />}>
          <Route index element={<Home />} />
          <Route path='login' element={<Login />} />
          <Route path='confirm/:token' element={<ConfirmAccount />} />
          <Route path='forgot-password' element={<ForgotPassword />} />
          <Route path='forgot-password/:token' element={<ResetPassword />} />
          <Route path='register' element={<Register />} />
          <Route path='about' element={<About />} />
        </Route>

        {/* Protected Routes */}
        <Route path='/admin' element={<AdminLayout />}>
          <Route index element={<AdminPatients />} />
          <Route path='profile' element={<EditProfile />} />
          <Route path='change-password' element={<ChangeAccountPassword />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
