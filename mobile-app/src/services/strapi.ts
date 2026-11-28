export type Locale = 'en' | 'uk';

export type Theme = 'light' | 'dark';

export interface Settings {
  url: string;
  locale: Locale;
  theme: Theme;
  jwt: string;
  userEmail: string;
}

const STORAGE_KEY = 'dogpedia.mobile.settings.v2';

const defaults: Settings = {
  url: (import.meta.env.VITE_STRAPI_URL as string | undefined) || 'http://localhost:1337',
  locale: 'uk',
  theme: 'light',
  jwt: '',
  userEmail: '',
};

export function loadSettings(): Settings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...defaults, ...JSON.parse(raw) } as Settings;
  } catch {
    // Ignore malformed local settings.
  }
  return { ...defaults };
}

export function saveSettings(next: Settings): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
}

export function isAuthenticated(): boolean {
  return Boolean(loadSettings().jwt);
}

export function logout(): void {
  saveSettings({ ...loadSettings(), jwt: '', userEmail: '' });
}

async function request<T>(
  method: string,
  path: string,
  body?: unknown,
  auth: 'jwt' | 'none' = 'none',
): Promise<T> {
  const settings = loadSettings();
  const base = settings.url.replace(/\/+$/, '');
  const url = new URL(path, `${base}/`);
  const headers: Record<string, string> = { accept: 'application/json' };
  if (body !== undefined) headers['content-type'] = 'application/json';
  if (auth === 'jwt' && settings.jwt) headers.authorization = `Bearer ${settings.jwt}`;

  const response = await fetch(url, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const text = await response.text();
  let parsed: any = {};
  try {
    parsed = text ? JSON.parse(text) : {};
  } catch {
    parsed = {};
  }
  if (!response.ok) {
    throw new Error(parsed.error?.message || parsed.error?.name || `${response.status} ${response.statusText}`);
  }
  return parsed as T;
}

/* Admin authentication */

export async function login(email: string, password: string): Promise<string> {
  const deviceId =
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : '00000000-0000-4000-8000-000000000001';
  const result = await request<{ data?: { token?: string } }>(
    'POST',
    '/admin/login',
    { email: email.trim(), password, deviceId, rememberMe: false },
  );
  const jwt = result.data?.token;
  if (!jwt) throw new Error('Сервер не повернув токен сеансу');
  saveSettings({ ...loadSettings(), jwt, userEmail: email.trim() });
  return jwt;
}

export async function currentUser(): Promise<string> {
  const result = await request<{ data?: { email?: string } }>('GET', '/admin/users/me', undefined, 'jwt');
  return result.data?.email || loadSettings().userEmail;
}

/* Public site content (Content API, no authentication) */

export interface ListOptions {
  locale: Locale;
  status: 'published' | 'draft';
  search?: string;
  titleField: string;
  populate?: string[];
}

export async function listEntries(endpoint: string, options: ListOptions): Promise<any[]> {
  const params = new URLSearchParams({
    locale: options.locale,
    status: options.status,
    'pagination[pageSize]': '100',
    sort: 'updatedAt:desc',
  });
  for (const relation of options.populate || []) params.append('populate', relation);
  if (options.search?.trim()) {
    params.set(`filters[${options.titleField}][$containsi]`, options.search.trim());
  }
  const result = await request<{ data: any[] }>('GET', `/api/${endpoint}?${params.toString()}`);
  return result.data || [];
}

export async function getBySlug(
  endpoint: string,
  slug: string,
  locale: Locale,
  populate: string[] = [],
): Promise<any | undefined> {
  const params = new URLSearchParams({
    locale,
    status: 'published',
    'filters[slug][$eq]': slug,
    'pagination[pageSize]': '1',
  });
  for (const relation of populate) params.append('populate', relation);
  const result = await request<{ data: any[] }>('GET', `/api/${endpoint}?${params.toString()}`);
  return result.data?.[0];
}

/* Content Manager API (admin JWT, no Content API token) */

function cmPath(uid: string, suffix = ''): string {
  return `/content-manager/collection-types/${uid}${suffix}`;
}

export function isPublishedEntry(entry: any): boolean {
  return entry?.status === 'published' || entry?.status === 'modified';
}

export async function listAdminEntries(uid: string, locale: Locale, status: 'published' | 'draft'): Promise<any[]> {
  const params = new URLSearchParams({
    locale,
    page: '1',
    pageSize: '100',
    sort: 'updatedAt:desc',
  });
  const result = await request<{ results?: any[] }>('GET', `${cmPath(uid)}?${params.toString()}`, undefined, 'jwt');
  const rows = result.results || [];
  return status === 'draft' ? rows.filter((row) => row.status === 'draft') : rows.filter(isPublishedEntry);
}

export async function getAdminEntry(uid: string, documentId: string, locale: Locale): Promise<any> {
  const result = await request<{ data: any }>(
    'GET',
    `${cmPath(uid, `/${documentId}`)}?${new URLSearchParams({ locale })}`,
    undefined,
    'jwt',
  );
  return result.data;
}

export async function saveAdminEntry(
  uid: string,
  documentId: string,
  locale: Locale,
  data: Record<string, unknown>,
  publish: boolean,
  wasPublished: boolean,
): Promise<any> {
  const query = `?${new URLSearchParams({ locale })}`;
  const result = await request<{ data: any }>(
    'PUT',
    `${cmPath(uid, `/${documentId}`)}${query}`,
    data,
    'jwt',
  );
  if (publish) {
    await request('POST', `${cmPath(uid, `/${documentId}/actions/publish`)}${query}`, {}, 'jwt');
  } else if (wasPublished) {
    await request('POST', `${cmPath(uid, `/${documentId}/actions/unpublish`)}${query}`, {}, 'jwt');
  }
  return result.data;
}

export async function createAdminEntry(
  uid: string,
  locale: Locale,
  data: Record<string, unknown>,
  publish: boolean,
): Promise<any> {
  const query = `?${new URLSearchParams({ locale })}`;
  const result = await request<{ data: any }>('POST', `${cmPath(uid)}${query}`, data, 'jwt');
  const documentId = result.data?.documentId;
  if (publish && documentId) {
    await request('POST', `${cmPath(uid, `/${documentId}/actions/publish`)}${query}`, {}, 'jwt');
  }
  return result.data;
}

/* Helpers for rich-text (Strapi blocks) fields */

export function blocksToText(value: unknown): string {
  if (typeof value === 'string') return value;
  if (!Array.isArray(value)) return '';
  return value
    .map((block: any) => {
      const children = Array.isArray(block?.children) ? block.children : [];
      const text = children.map((child: any) => child?.text || '').join('');
      return block?.type === 'heading' ? `${text}\n` : text;
    })
    .filter(Boolean)
    .join('\n\n');
}

export function textToBlocks(value: string): any[] {
  return value
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((text) => ({ type: 'paragraph', children: [{ type: 'text', text }] }));
}

export function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}
