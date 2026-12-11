import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

import { apiRequest } from '@/config/api';
import { getApiErrorMessage } from '@/helpers/get-api-error-message';
import { recoverSchema } from '@/lib/form-schemas';

export function useRecover() {
  const form = useForm({
    resolver: zodResolver(recoverSchema),
    mode: 'onTouched',
    defaultValues: { email: '' },
  });
  const handleSubmit = form.handleSubmit(async values => {
    try {
      const { data } = await apiRequest<{ msg: string }>('/veterinarians/forgot-password', {
        method: 'POST',
        body: values,
      });
      toast.success(data.msg);
      form.reset();
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }
  });
  return { form, handleSubmit };
}
