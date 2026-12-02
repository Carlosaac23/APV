import axios from 'axios';

export function getApiErrorMessage(error: unknown): string {
  if (axios.isAxiosError<{ msg?: string }>(error)) {
    return error.response?.data?.msg || 'Unexpected error';
  }
  return 'Unexpected error';
}
