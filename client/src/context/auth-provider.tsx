import type { Dispatch, PropsWithChildren, SetStateAction } from 'react';

import { useState, createContext, useEffect, useContext } from 'react';
import { toast } from 'sonner';

import type { PasswordInput, ProfileInput, VeterinarianProfile } from '@/types/auth';

import { apiRequest } from '@/config/api';
import { getApiErrorMessage } from '@/helpers/get-api-error-message';

interface AuthContextValue {
  auth: VeterinarianProfile | null;
  setAuth: Dispatch<SetStateAction<VeterinarianProfile | null>>;
  loading: boolean;
  setLoading: Dispatch<SetStateAction<boolean>>;
  authUser: () => Promise<void>;
  logout: () => void;
  updateProfile: (profileData: ProfileInput) => Promise<boolean>;
  savePassword: (passwordData: PasswordInput) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: PropsWithChildren) {
  const [loading, setLoading] = useState(true);
  const [auth, setAuth] = useState<VeterinarianProfile | null>(null);

  async function authUser() {
    const token = localStorage.getItem('apv_token');

    if (!token) {
      setAuth(null);
      setLoading(false);
      return;
    }

    try {
      const { data } = await apiRequest<VeterinarianProfile>('/veterinarians/profile', { token });
      setAuth(data);
    } catch (error) {
      toast.error(getApiErrorMessage(error));
      setAuth(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    authUser();
  }, []);

  function logout() {
    localStorage.removeItem('apv_token');
    setAuth(null);
  }

  async function updateProfile(profileData: ProfileInput) {
    const token = localStorage.getItem('apv_token');
    if (!token || !auth) return false;
    const accountId = auth._id;
    try {
      const { data } = await apiRequest<{ msg: string }>(`/veterinarians/profile/${accountId}`, {
        method: 'PUT',
        body: profileData,
        token,
      });
      setAuth(current => (current?._id === accountId ? { ...current, ...profileData } : current));
      toast.success(data.msg);
      return true;
    } catch (error) {
      toast.error(getApiErrorMessage(error));
      return false;
    }
  }

  async function savePassword(passwordData: PasswordInput) {
    const token = localStorage.getItem('apv_token');
    if (!token) return false;
    try {
      const { data } = await apiRequest<{ msg: string }>('/veterinarians/update-password', {
        method: 'PUT',
        body: passwordData,
        token,
      });
      toast.success(data.msg);
      return true;
    } catch (error) {
      toast.error(getApiErrorMessage(error));
      return false;
    }
  }

  return (
    <AuthContext.Provider
      value={{
        auth,
        setAuth,
        loading,
        setLoading,
        authUser,
        logout,
        updateProfile,
        savePassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
