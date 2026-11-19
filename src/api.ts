import type { Report, User } from './types';

const API_URL = (
  import.meta.env.VITE_API_URL as string | undefined
)?.replace(/\/$/, '') ?? '';

interface ApiErrorBody {
  message?: string | string[];
}

async function request<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const isFormData = options.body instanceof FormData;

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
      ...(options.headers ?? {}),
    },
  });

  const data = (await response
    .json()
    .catch(() => null)) as (T & ApiErrorBody) | null;

  if (!response.ok) {
    const message = Array.isArray(data?.message)
      ? data.message.join(', ')
      : data?.message;

    throw new Error(
      message || `Error ${response.status} al conectar con la API`,
    );
  }

  return data as T;
}

export function login(email: string, password: string): Promise<User> {
  return request<{ message: string; user: User }>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  }).then((data) => data.user);
}

export function register(payload: {
  name: string;
  email: string;
  password: string;
  isNotificationEnabled: boolean;
}): Promise<User> {
  return request<User>('/auth/register', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function getReports(): Promise<Report[]> {
  return request<Report[]>('/reports');
}

export function createReport(formData: FormData): Promise<Report> {
  return request<Report>('/reports', {
    method: 'POST',
    body: formData,
  });
}

export function getUsers(): Promise<User[]> {
  return request<User[]>('/user');
}
