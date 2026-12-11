import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

import { apiRequest } from '@/config/api';
import { useAuth } from '@/context/auth-provider';
import { getApiErrorMessage } from '@/helpers/get-api-error-message';
import { usePageTransition } from '@/hooks/use-page-transition';
import { loginSchema } from '@/lib/form-schemas';

export function useLogin() {
  const form = useForm({
    resolver: zodResolver(loginSchema),
    mode: 'onTouched',
    defaultValues: { email: '', password: '' },
  });
  const navigate = useNavigate();
  const viewTransition = usePageTransition();
  const { authUser, setLoading } = useAuth();
  const handleSubmit = form.handleSubmit(async values => {
    try {
      const { data } = await apiRequest<{ token: string }>('/veterinarians/login', {
        method: 'POST',
        body: values,
      });
      localStorage.setItem('apv_token', data.token);
      setLoading(true);
      await authUser();
      await navigate('/admin', { viewTransition });
    } catch (error) {
      toast.error(getApiErrorMessage(error));
      setLoading(false);
    }
  });
  return { form, handleSubmit };
}
