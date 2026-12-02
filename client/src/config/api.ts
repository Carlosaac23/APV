interface ApiRequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  body?: unknown;
  token?: string | null;
}

export class ApiError extends Error {
  readonly status: number;

  constructor(status: number, message = 'Unexpected error') {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export async function apiRequest<T>(
  path: string,
  { method = 'GET', body, token }: ApiRequestOptions = {}
): Promise<{ data: T; status: number }> {
  const headers = new Headers();
  if (body !== undefined) headers.set('Content-Type', 'application/json');
  if (token) headers.set('Authorization', `Bearer ${token}`);

  const baseUrl = `${import.meta.env.VITE_BACKEND_URL.replace(/\/$/, '')}/api`;
  const res = await fetch(`${baseUrl}/${path.replace(/^\//, '')}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  const text = await res.text();
  if (!text.trim()) {
    throw new ApiError(res.status);
  }

  let data: unknown;

  try {
    data = JSON.parse(text);
  } catch {
    throw new ApiError(res.status);
  }

  if (!res.ok) {
    const message =
      data && typeof data === 'object' && 'msg' in data && typeof data.msg === 'string'
        ? data.msg || undefined
        : undefined;

    throw new ApiError(res.status, message);
  }

  return { data: data as T, status: res.status };
}
