import { Outlet } from 'react-router-dom';

export default function AuthLayout() {
  return (
    <main className='page-content flex-1'>
      <Outlet />
    </main>
  );
}
