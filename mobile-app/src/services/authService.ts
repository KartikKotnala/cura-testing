import * as SecureStore from 'expo-secure-store';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_ROUTES } from '../constants/api';
import { STORAGE_KEYS } from '../constants/storage';
import { apiFetch } from '../utils/apiClient';
import type { AuthResponse, User, UserRole } from '../types';

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  role: UserRole;
}

export interface LoginPayload {
  email: string;
  password: string;
  role: UserRole;
}

async function persistSession(auth: AuthResponse) {
  await SecureStore.setItemAsync(STORAGE_KEYS.AUTH_TOKEN, auth.token);
  await SecureStore.setItemAsync(STORAGE_KEYS.REFRESH_TOKEN, auth.refreshToken);
  await AsyncStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(auth.user));
}

export async function registerUser(
  payload: RegisterPayload
): Promise<AuthResponse> {
  const data = await apiFetch<AuthResponse>(API_ROUTES.auth.register, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  await persistSession(data);
  return data;
}

export async function loginUser(payload: LoginPayload): Promise<AuthResponse> {
  const data = await apiFetch<AuthResponse>(API_ROUTES.auth.login, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  await persistSession(data);
  return data;
}

export async function logoutUser(token: string): Promise<void> {
  await apiFetch<{ message: string }>(API_ROUTES.auth.logout, {
    method: 'POST',
    token,
  });
}

export async function fetchCurrentUser(token: string): Promise<User> {
  return apiFetch<User>(API_ROUTES.auth.me, { token });
}

export async function getStoredToken(): Promise<string | null> {
  console.log('AUTH_TOKEN =', STORAGE_KEYS.AUTH_TOKEN);
  return SecureStore.getItemAsync(STORAGE_KEYS.AUTH_TOKEN);
}

export async function getStoredSession(): Promise<User | null> {
  const raw = await AsyncStorage.getItem(STORAGE_KEYS.SESSION);
  return raw ? (JSON.parse(raw) as User) : null;
}

export async function clearSession(): Promise<void> {
  await SecureStore.deleteItemAsync(STORAGE_KEYS.AUTH_TOKEN);
  await SecureStore.deleteItemAsync(STORAGE_KEYS.REFRESH_TOKEN);
  await AsyncStorage.removeItem(STORAGE_KEYS.SESSION);
}

export async function setOnboardedFlag(value: boolean): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEYS.ONBOARDED, value ? '1' : '0');
}

export async function getOnboardedFlag(): Promise<boolean> {
  const v = await AsyncStorage.getItem(STORAGE_KEYS.ONBOARDED);
  return v === '1';
}
