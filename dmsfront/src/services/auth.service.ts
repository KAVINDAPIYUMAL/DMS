/**
 * Auth Service
 * Encapsulates authentication requests for login/logout.
 * TODO: Replace mock implementation with real API calls using `apiClient` and `API_ENDPOINTS.auth`.
 */

import type { LoginRequest, User, UserRole } from '@/types';
// import type { LoginResponse } from '@/types';
// import { apiClient } from './apiClient';
// import { API_ENDPOINTS } from './endpoints';

export interface AuthSessionResult {
  token: string;
  user: User;
}

/**
 * Authenticate a user with username and password.
 * TODO: Replace with `apiClient.post<LoginResponse>(API_ENDPOINTS.auth.login, credentials)`
 */
export async function loginWithCredentials(
  credentials: LoginRequest
): Promise<AuthSessionResult> {
  await new Promise((resolve) => setTimeout(resolve, 800));

  const trimmedUsername = credentials.username.trim();
  const safeHandle = trimmedUsername.toLowerCase().replace(/\s+/g, '.') || 'officer';
  void credentials.password;

  const user: User = {
    id: '1',
    name: trimmedUsername || 'DGI Officer',
    email: `${safeHandle}@dgi.gov.lk`,
    role: 'Officer' as UserRole,
    department: 'Department of Government Information',
  };

  return {
    token: `mock-jwt-token-${Date.now()}`,
    user,
  };
}
