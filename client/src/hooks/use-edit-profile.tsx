import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

import { useAuth } from '@/context/auth-provider';
import { profileSchema } from '@/lib/form-schemas';

export function useEditProfile() {
  const { auth, updateProfile } = useAuth();
  const form = useForm({
    resolver: zodResolver(profileSchema),
    mode: 'onTouched',
    defaultValues: { name: '', email: '', phone: '', web: '' },
  });
  const { reset } = form;
  useEffect(() => {
    reset({
      name: auth?.name ?? '',
      email: auth?.email ?? '',
      phone: auth?.phone ?? '',
      web: auth?.web ?? '',
    });
  }, [auth, reset]);
  const handleSubmit = form.handleSubmit(async values => {
    await updateProfile(values);
  });
  return { form, handleSubmit };
}
