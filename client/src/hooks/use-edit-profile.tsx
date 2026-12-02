import type { SubmitEvent } from 'react';

import { useEffect, useState } from 'react';
import { toast } from 'sonner';

import type { ProfileInput } from '@/types/auth';

import { useAuth } from '@/context/auth-provider';

export function useEditProfile() {
  const [profile, setProfile] = useState<ProfileInput>({ name: '', email: '', phone: '', web: '' });
  const { auth, updateProfile } = useAuth();

  useEffect(() => {
    setProfile({
      name: auth?.name ?? '',
      email: auth?.email ?? '',
      phone: auth?.phone ?? '',
      web: auth?.web ?? '',
    });
  }, [auth]);

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const { name, email } = profile;

    if ([name, email].includes('')) {
      toast.error('Name and Email fields are required');
      return;
    }

    await updateProfile(profile);
  }

  return { profile, setProfile, handleSubmit };
}
