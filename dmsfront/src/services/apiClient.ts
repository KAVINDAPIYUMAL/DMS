/**
 * API Client — Centralized HTTP Client
 *
 * Provides a typed fetch wrapper with:
 * - Base URL from environment variable (`NEXT_PUBLIC_API_BASE_URL`)
 * - Automatic Bearer token injection
 * - Standardized error handling (`ApiClientError`)
 * - Unauthorized event dispatch on HTTP 401
 * - JSON and multipart FormData support
 */

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || '';

export const AUTH_TOKEN_KEY = 'dms_auth_token';
export const AUTH_USER_KEY = 'dms_user';
export const AUTH_UNAUTHORIZED_EVENT = 'dms-unauthorized';

/** Custom error class for API failures */
export class ApiClientError extends Error {
  public status: number;
  public code?: string;

  constructor(message: string, status: number, code?: string) {
    super(message);
    this.name = 'ApiClientError';
    this.status = status;
    this.code = code;
  }
}

/** Get the stored auth token (client-side only) */
function getAuthToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(AUTH_TOKEN_KEY);
}

/** Build headers with optional auth token */
function buildHeaders(customHeaders?: HeadersInit): Headers {
  const headers = new Headers({
    'Content-Type': 'application/json',
    Accept: 'application/json',
    ...customHeaders,
  });

  const token = getAuthToken();
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  return headers;
}

/** Parse API response and handle errors */
async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    let message = `Request failed with status ${response.status}`;
    let code: string | undefined;

    try {
      const errorBody = await response.json();
      message = errorBody.message || message;
      code = errorBody.code;
    } catch {
      // Response body is not JSON — use the default message
    }

    if (response.status === 401 && typeof window !== 'undefined') {
      localStorage.removeItem(AUTH_TOKEN_KEY);
      localStorage.removeItem(AUTH_USER_KEY);
      window.dispatchEvent(new Event(AUTH_UNAUTHORIZED_EVENT));
    }

    throw new ApiClientError(message, response.status, code);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

/** Centralized API client for all backend calls */
export const apiClient = {
  async get<T>(endpoint: string, customHeaders?: HeadersInit): Promise<T> {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'GET',
      headers: buildHeaders(customHeaders),
    });
    return handleResponse<T>(response);
  },

  async post<T>(endpoint: string, body?: unknown, customHeaders?: HeadersInit): Promise<T> {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: buildHeaders(customHeaders),
      body: body ? JSON.stringify(body) : undefined,
    });
    return handleResponse<T>(response);
  },

  async put<T>(endpoint: string, body?: unknown, customHeaders?: HeadersInit): Promise<T> {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'PUT',
      headers: buildHeaders(customHeaders),
      body: body ? JSON.stringify(body) : undefined,
    });
    return handleResponse<T>(response);
  },

  async patch<T>(endpoint: string, body?: unknown, customHeaders?: HeadersInit): Promise<T> {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'PATCH',
      headers: buildHeaders(customHeaders),
      body: body ? JSON.stringify(body) : undefined,
    });
    return handleResponse<T>(response);
  },

  async delete<T>(endpoint: string, customHeaders?: HeadersInit): Promise<T> {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'DELETE',
      headers: buildHeaders(customHeaders),
    });
    return handleResponse<T>(response);
  },

  /** POST with FormData (multipart file upload — browser sets Content-Type boundary) */
  async upload<T>(endpoint: string, formData: FormData): Promise<T> {
    const headers = new Headers();
    const token = getAuthToken();
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }

    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'POST',
      headers,
      body: formData,
    });
    return handleResponse<T>(response);
  },
};
