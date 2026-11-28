const rawUrl =
  import.meta.env.STRAPI_URL ||
  (typeof process !== 'undefined' ? process.env.STRAPI_URL : undefined) ||
  'http://localhost:1337';
const API_URL = rawUrl.replace(/\/+$/, '');
const TOKEN =
  import.meta.env.STRAPI_API_TOKEN ||
  (typeof process !== 'undefined' ? process.env.STRAPI_API_TOKEN : undefined) ||
  '';

export type StrapiParamValue = string | number | boolean | undefined | string[];
export type StrapiParams = Record<string, StrapiParamValue>;

export class StrapiHttpError extends Error {
  constructor(public readonly status: number, message: string) {
    super(message);
    this.name = 'StrapiHttpError';
  }
}

const warned = new Set<string>();

function warnOnce(message: string) {
  if (warned.has(message)) return;
  warned.add(message);
  console.warn(`[strapi] ${message}`);
}

export async function strapiGet<T = any>(path: string, params: StrapiParams = {}): Promise<T> {
  const url = new URL(`${API_URL}/api/${path}`);
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === '') continue;
    if (Array.isArray(value)) {
      value.forEach((item, index) => {
        if (item) url.searchParams.set(`${key}[${index}]`, item);
      });
    } else {
      url.searchParams.set(key, String(value));
    }
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 3500);
  try {
    const response = await fetch(url, {
      headers: TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {},
      signal: controller.signal,
    });
    if (!response.ok) throw new StrapiHttpError(response.status, `${response.status} ${response.statusText}`);
    const payload = await response.json();
    return payload.data as T;
  } finally {
    clearTimeout(timeout);
  }
}

export async function strapiGetAll<T = any>(path: string, params: StrapiParams = {}): Promise<T[]> {
  const pageSize = Number(params['pagination[pageSize]'] || 100);
  const all: T[] = [];
  for (let page = 1; page <= 100; page += 1) {
    const items = await strapiGet<T[]>(path, { ...params, 'pagination[page]': page });
    if (!Array.isArray(items) || items.length === 0) break;
    all.push(...items);
    if (items.length < pageSize) break;
  }
  return all;
}

export async function withFallback<T>(label: string, loader: () => Promise<T>, fallback: () => T): Promise<T> {
  try {
    return await loader();
  } catch (error) {
    // Network/timeout and server errors can use local content during builds.
    // Auth and schema errors must surface so misconfiguration is not hidden.
    const canFallback = !(error instanceof StrapiHttpError) || error.status >= 500;
    if (!canFallback) throw error;
    const reason = error instanceof Error ? error.message : String(error);
    warnOnce(`${label} unavailable (${reason}); using local fixture data.`);
    return fallback();
  }
}

export function seoOf(item: any) {
  const seo = item?.seo || {};
  return {
    title: seo.metaTitle || item?.title || item?.term || '',
    description: seo.metaDescription || item?.description || item?.summary || item?.excerpt || '',
    image: seo.ogImage?.url,
    noIndex: Boolean(seo.noIndex),
    canonical: seo.canonicalURL,
  };
}

export function imageUrl(media: any): string | undefined {
  if (!media) return undefined;
  if (typeof media === 'string') return media;
  return media.url?.startsWith('/') ? `${API_URL}${media.url}` : media.url;
}
