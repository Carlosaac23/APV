import { ApiError } from '@/config/api';

export function getApiErrorMessage(error: unknown): string {
  return error instanceof ApiError ? error.message : 'Unexpected error';
}
