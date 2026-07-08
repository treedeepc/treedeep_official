import { API_BASE } from '@/lib/config';
import type { ApiResponse } from '@/lib/types/cms';

class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export async function apiFetch<T>(
  path: string,
  options: RequestInit & { revalidate?: number } = {},
): Promise<T> {
  const { revalidate, ...fetchOptions } = options;

  const url = path.startsWith('http') ? path : `${API_BASE}${path}`;

  const res = await fetch(url, {
    ...fetchOptions,
    next: {
      revalidate: revalidate ?? 60,
      ...(fetchOptions.next as Record<string, unknown>),
    },
    headers: {
      'Content-Type': 'application/json',
      ...fetchOptions.headers,
    },
  });

  if (!res.ok) {
    throw new ApiError(res.status, `API error: ${res.status} ${res.statusText}`);
  }

  const json: ApiResponse<T> = await res.json();

  if (json.code !== 200) {
    throw new ApiError(json.code, json.msg || json.message || 'Unknown error');
  }

  return json.data;
}

export async function apiFetchText(
  path: string,
  options: RequestInit & { revalidate?: number } = {},
): Promise<string> {
  const { revalidate, ...fetchOptions } = options;
  const url = path.startsWith('http') ? path : `${API_BASE}${path}`;

  const res = await fetch(url, {
    ...fetchOptions,
    next: {
      revalidate: revalidate ?? 60,
      ...(fetchOptions.next as Record<string, unknown>),
    },
  });

  if (!res.ok) {
    throw new ApiError(res.status, `API error: ${res.status}`);
  }

  return res.text();
}

export { ApiError };
