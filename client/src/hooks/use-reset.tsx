import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useParams } from 'react-router-dom';
import { toast } from 'sonner';

import { apiRequest } from '@/config/api';
import { getApiErrorMessage } from '@/helpers/get-api-error-message';
import { usePasswordConfirmation } from '@/hooks/use-password-confirmation';
import { resetSchema } from '@/lib/form-schemas';

export function useReset() {
  const { token } = useParams();
  const [status, setStatus] = useState<'loading' | 'valid' | 'invalid' | 'complete'>('loading');
  const form = useForm({
    resolver: zodResolver(resetSchema),
    mode: 'onTouched',
    defaultValues: { password: '', confirmPassword: '' },
  });
  usePasswordConfirmation(form, 'password', 'confirmPassword');
  useEffect(() => {
    let active = true;
    setStatus('loading');
    apiRequest(`/veterinarians/forgot-password/${token}`)
      .then(() => {
        if (active) setStatus('valid');
      })
      .catch(() => {
        if (active) setStatus('invalid');
      });
    return () => {
      active = false;
    };
  }, [token]);
  const handleSubmit = form.handleSubmit(async ({ password }) => {
    try {
      const { data } = await apiRequest<{ msg: string }>(
        `/veterinarians/forgot-password/${token}`,
        { method: 'POST', body: { password } }
      );
      toast.success(data.msg);
      form.reset();
      setStatus('complete');
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }
  });
  return { form, handleSubmit, status };
}
