import type { SubmitEvent } from 'react';

import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { toast } from 'sonner';

import { apiRequest } from '@/config/api';
import { getApiErrorMessage } from '@/helpers/get-api-error-message';

export function useReset() {
  const { token } = useParams();
  const [password, setPassword] = useState('');
  const [validToken, setValidToken] = useState(false);
  const [modifiedPassword, setModifiedPassword] = useState(false);

  useEffect(() => {
    async function verifyToken() {
      try {
        await apiRequest<{ msg: string }>(`/veterinarians/forgot-password/${token}`);
        toast.success('Enter your new password');
        setValidToken(true);
      } catch (error) {
        console.error(error);
        toast.error('There was an error with the link');
      }
    }

    verifyToken();
  }, []);

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    if (password.length < 6) {
      toast.error('Password must be at least 6 characters long');
      return;
    }

    try {
      const URL = `/veterinarians/forgot-password/${token}`;
      const { data } = await apiRequest<{ msg: string }>(URL, {
        method: 'POST',
        body: { password },
      });

      toast.success(data?.msg);
      setPassword('');
      setModifiedPassword(true);
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }
  }

  return { password, setPassword, validToken, modifiedPassword, handleSubmit };
}
