import '@/index.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Toaster } from 'sonner';

import App from '@/App';
import { AuthProvider } from '@/context/auth-provider';
import { PatientsProvider } from '@/context/patients-provider';

const root = document.getElementById('root');
if (!root) throw new Error('Root element not found');

createRoot(root).render(
  <StrictMode>
    <AuthProvider>
      <PatientsProvider>
        <Toaster richColors />
        <App />
      </PatientsProvider>
    </AuthProvider>
  </StrictMode>
);
