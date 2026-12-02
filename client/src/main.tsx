import '@/index.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'sonner';

import App from '@/App.tsx';
import Footer from '@/components/footer';
import Header from '@/components/header';
import { AuthProvider } from '@/context/auth-provider';
import { PatientsProvider } from '@/context/patients-provider';

const root = document.getElementById('root');
if (!root) {
  throw new Error('Root element not found');
}

createRoot(root).render(
  <StrictMode>
    <AuthProvider>
      <PatientsProvider>
        <BrowserRouter>
          <div className='flex min-h-screen flex-col'>
            <Toaster richColors={true} />
            <Header />
            <App />
            <Footer />
          </div>
        </BrowserRouter>
      </PatientsProvider>
    </AuthProvider>
  </StrictMode>
);
