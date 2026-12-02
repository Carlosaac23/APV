import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { toast } from 'sonner';

import { axiosClient } from '@/config/axios';
import { getApiErrorMessage } from '@/helpers/get-api-error-message';

export function useConfirm() {
  const [accountConfirmed, setAccountConfirmed] = useState(false);

  const { token } = useParams();

  useEffect(() => {
    async function confirmAccount() {
      try {
        const URL = `/veterinarians/confirm/${token}`;
        const { data } = await axiosClient(URL);

        setAccountConfirmed(true);
        toast.success(data?.msg);
      } catch (error) {
        toast.error(getApiErrorMessage(error));
      }
    }

    confirmAccount();
  }, [token]);

  return { accountConfirmed };
}
