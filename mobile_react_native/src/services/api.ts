import Constants from 'expo-constants';
import { Platform } from 'react-native';
import type { User } from '@/types';

// URL de l'API : IP locale Expo sur téléphone, 127.0.0.1 sur navigateur
function getApiUrl(): string {
  if (Platform.OS === 'web') return 'http://127.0.0.1:8000/api';
  const ip = Constants.expoConfig?.hostUri?.split(':')[0];
  if (ip) return `http://${ip}:8000/api`;
  return Platform.OS === 'android' ? 'http://10.0.2.2:8000/api' : 'http://127.0.0.1:8000/api';
}

export const API_URL = getApiUrl();

// Session simple (token JWT + utilisateur connecté)
let token: string | null = null;
let user: User | null = null;

export const setSession = (newToken: string, newUser: User) => {
  token = newToken;
  user = newUser;
};

export const clearSession = () => {
  token = null;
  user = null;
};

export const getToken = () => token;
export const getUser = () => user;

// Formate une date SQL/ISO en xx/xx/xx
export function formatDateShort(date?: string | null): string {
  if (!date) return '—';
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return date;
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yy = String(d.getFullYear()).slice(-2);
  return `${dd}/${mm}/${yy}`;
}

// Fonction centrale d'appel à l'API REST
async function call<T>(method: 'GET' | 'POST' | 'PUT', path: string, body?: unknown): Promise<T> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  }).catch(() => {
    throw new Error(`API inaccessible (${API_URL})`);
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (res.status === 401 && path !== '/auth/login') clearSession();
    throw new Error(data.error || 'Erreur serveur');
  }
  return data as T;
}

export const api = {
  get: <T>(path: string) => call<T>('GET', path),
  post: <T>(path: string, body?: unknown) => call<T>('POST', path, body),
  put: <T>(path: string, body?: unknown) => call<T>('PUT', path, body),
};
