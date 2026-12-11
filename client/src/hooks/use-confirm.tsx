import { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';

import { apiRequest } from '@/config/api';
import { getApiErrorMessage } from '@/helpers/get-api-error-message';

export function useConfirm() {
  const [status, setStatus] = useState<'loading' | 'confirmed' | 'error'>('loading');
  const [message, setMessage] = useState('');
  const { token } = useParams();
  const request = useRef<{
    token: string | undefined;
    promise: Promise<{ data: { msg: string }; status: number }>;
  } | null>(null);
  useEffect(() => {
    let active = true;
    setStatus('loading');
    if (request.current?.token !== token || !request.current) {
      request.current = {
        token,
        promise: apiRequest<{ msg: string }>(`/veterinarians/confirm/${token}`),
      };
    }
    request.current.promise
      .then(({ data }) => {
        if (active) {
          setMessage(data.msg);
          setStatus('confirmed');
        }
      })
      .catch(error => {
        if (active) {
          setMessage(getApiErrorMessage(error));
          setStatus('error');
        }
      });
    return () => {
      active = false;
    };
  }, [token]);
  return { status, message };
}
