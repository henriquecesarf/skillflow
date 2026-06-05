import { usersClient } from './client';
import type { User } from '../types/user';

export async function fetchUsers(): Promise<User[]> {
  const { data } = await usersClient.get<User[]>('/users');
  return data;
}

export async function fetchUserById(id: number): Promise<User> {
  const { data } = await usersClient.get<User>(`/users/${id}`);
  return data;
}
