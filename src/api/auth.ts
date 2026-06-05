import { apiClient } from './client';
import type { AuthResponse, LoginCredentials } from '../types/auth';

export async function login(credentials: LoginCredentials): Promise<AuthResponse> {
  const { data } = await apiClient.post<AuthResponse>('/auth/login', credentials);
  return data;
}
