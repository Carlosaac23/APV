import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

import { apiRequest } from '@/config/api';
import { getApiErrorMessage } from '@/helpers/get-api-error-message';
import { usePasswordConfirmation } from '@/hooks/use-password-confirmation';
import { registerSchema } from '@/lib/form-schemas';

export function useRegister() {
  const form = useForm({
    resolver: zodResolver(registerSchema),
    mode: 'onTouched',
    defaultValues: { name: '', email: '', password: '', confirmPassword: '' },
  });
  usePasswordConfirmation(form, 'password', 'confirmPassword');
  const handleSubmit = form.handleSubmit(async values => {
    try {
      const { data } = await apiRequest<{ msg: string }>('/veterinarians', {
        method: 'POST',
        body: { name: values.name, email: values.email, password: values.password },
      });
      toast.success(data.msg);
      form.reset();
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }
  });
  return { form, handleSubmit };
}
