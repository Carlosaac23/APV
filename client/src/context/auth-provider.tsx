import type { Dispatch, PropsWithChildren, SetStateAction } from 'react';

import { useState, createContext, useEffect, useContext } from 'react';
import { toast } from 'sonner';

import type { PasswordInput, ProfileInput, VeterinarianProfile } from '@/types/auth';

import { axiosClient } from '@/config/axios';
import { getApiErrorMessage } from '@/helpers/get-api-error-message';

interface AuthContextValue {
  auth: VeterinarianProfile | null;
  setAuth: Dispatch<SetStateAction<VeterinarianProfile | null>>;
  loading: boolean;
  setLoading: Dispatch<SetStateAction<boolean>>;
  authUser: () => Promise<void>;
  logout: () => void;
  updateProfile: (profileData: ProfileInput) => Promise<void>;
  savePassword: (passwordData: PasswordInput) => Promise<void>;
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

    const config = {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    };

    try {
      const { data } = await axiosClient.get<VeterinarianProfile>('/veterinarians/profile', config);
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

    if (!token || !auth) {
      setAuth(null);
      setLoading(false);
      return;
    }

    const config = {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    };

    try {
      const URL = `/veterinarians/profile/${auth._id}`;
      const { data } = await axiosClient.put(URL, profileData, config);

      toast.success(data.msg);
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }
  }

  async function savePassword(passwordData: PasswordInput) {
    const token = localStorage.getItem('apv_token');

    if (!token) {
      setAuth(null);
      setLoading(false);
      return;
    }

    const config = {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    };

    try {
      const URL = '/veterinarians/update-password';
      const { data } = await axiosClient.put(URL, passwordData, config);

      toast.success(data?.msg);
    } catch (error) {
      toast.error(getApiErrorMessage(error));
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
