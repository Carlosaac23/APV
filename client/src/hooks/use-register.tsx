import type { ChangeEvent, SubmitEvent } from 'react';

import { useState } from 'react';
import { toast } from 'sonner';

import { apiRequest } from '@/config/api';
import { getApiErrorMessage } from '@/helpers/get-api-error-message';

export function useRegister() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  };

  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  const handlePasswordChange = (e: ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
  };

  const handleConfirmPasswordChange = (e: ChangeEvent<HTMLInputElement>) => {
    setConfirmPassword(e.target.value);
  };

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if ([name, email, password, confirmPassword].includes('')) {
      toast.error('All fields are required.');
      return;
    }

    if (password !== confirmPassword) {
      toast.error('The passwords do not match.');
      return;
    }

    if (password.length < 6) {
      toast.error('The password is very short. It must be longer than 6 characters.');
      return;
    }

    try {
      const { data } = await apiRequest<{ msg: string }>('/veterinarians', {
        method: 'POST',
        body: { name, email, password },
      });

      setName('');
      setEmail('');
      setPassword('');
      setConfirmPassword('');

      toast.success(data?.msg);
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }
  };

  return {
    name,
    handleNameChange,
    email,
    handleEmailChange,
    password,
    handlePasswordChange,
    confirmPassword,
    handleConfirmPasswordChange,
    handleSubmit,
  };
}
