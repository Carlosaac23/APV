import type { SubmitEvent } from 'react';

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

import { apiRequest } from '@/config/api';
import { useAuth } from '@/context/auth-provider';
import { getApiErrorMessage } from '@/helpers/get-api-error-message';

export function useLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { authUser, setLoading } = useAuth();

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    if (email === '') {
      toast.error('Email is required');
      return;
    }
    if (password === '') {
      toast.error('Password is required');
      return;
    }

    try {
      const { data } = await apiRequest<{ token: string }>('/veterinarians/login', {
        method: 'POST',
        body: { email, password },
      });

      localStorage.setItem('apv_token', data.token);
      setLoading(true);
      await authUser();
      navigate('/admin');
    } catch (error) {
      toast.error(getApiErrorMessage(error));
      setLoading(false);
    }
  }

  return { email, setEmail, password, setPassword, handleSubmit };
}
