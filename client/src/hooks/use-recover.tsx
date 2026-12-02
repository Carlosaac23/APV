import type { ChangeEvent, SubmitEvent } from 'react';

import { useState } from 'react';
import { toast } from 'sonner';

import { axiosClient } from '@/config/axios';
import { getApiErrorMessage } from '@/helpers/get-api-error-message';

export function useRecover() {
  const [email, setEmail] = useState('');

  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (email === '') {
      toast.error('You must enter a valid email.');
      return;
    }

    try {
      const { data } = await axiosClient.post('/veterinarians/forgot-password', { email });

      setEmail('');

      toast.success(data?.msg);
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }
  };

  return { email, handleEmailChange, handleSubmit };
}
