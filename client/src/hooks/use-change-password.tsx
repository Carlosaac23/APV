import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import { useAuth } from '@/context/auth-provider';
import { usePasswordConfirmation } from '@/hooks/use-password-confirmation';
import { passwordSchema } from '@/lib/form-schemas';

export function useChangePassword() {
  const { savePassword } = useAuth();
  const form = useForm({
    resolver: zodResolver(passwordSchema),
    mode: 'onTouched',
    defaultValues: { current_password: '', new_password: '', confirmPassword: '' },
  });
  usePasswordConfirmation(form, 'new_password', 'confirmPassword');
  const handleSubmit = form.handleSubmit(async ({ current_password, new_password }) => {
    if (await savePassword({ current_password, new_password })) form.reset();
  });
  return { form, handleSubmit };
}
