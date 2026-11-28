#!/usr/bin/env node
// Fills the local Strapi instance with published EN/UK demo content.
// Run from the repository root after `docker compose up -d --build`:
//   node scripts/seed-strapi.mjs
// Uses a temporary full-access API token and deletes it when finished.
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import {
  articleCategories, blocks, breedList, breedPayload, calculators, comparisons,
  counters, glossary, groups, guides, posts, seo, siteSettings,
} from './seed-data.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BASE = (process.env.STRAPI_URL || 'http://localhost:1337').replace(/\/+$/, '');
const DEVICE_ID = '00000000-0000-4000-8000-000000000001';

async function envDefaults() {
  const values = {};
  try {
    const text = await readFile(path.join(root, '.env'), 'utf8');
    for (const line of text.split(/\r?\n/)) {
      const match = line.match(/^\s*([A-Z0-9_]+)=(.*)$/);
      if (match) values[match[1]] = match[2].trim().replace(/^["']|["']$/g, '');
    }
  } catch {
    // Environment variables alone are also fine.
  }
  return values;
}

const env = await envDefaults();
const EMAIL = process.env.STRAPI_ADMIN_EMAIL || env.STRAPI_ADMIN_EMAIL || 'admin@admin.com';
const PASSWORD = process.env.STRAPI_ADMIN_PASSWORD || env.STRAPI_ADMIN_PASSWORD || 'Admin1qwerty';

async function jsonRequest(url, options = {}) {
  const response = await fetch(url, options);
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(`${response.status} ${body.error?.name || ''}: ${body.error?.message || response.statusText} (${url})`);
  }
  return body;
}

let adminToken;
let apiToken;
let createdTokenId;

async function authenticate() {
  if (process.env.STRAPI_SEED_API_TOKEN) {
    apiToken = process.env.STRAPI_SEED_API_TOKEN;
    console.log('Using STRAPI_SEED_API_TOKEN from the environment.');
    return;
  }
  const login = await jsonRequest(`${BASE}/admin/login`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ email: EMAIL, password: PASSWORD, deviceId: DEVICE_ID, rememberMe: false }),
  });
  adminToken = login.data.token;
  const existingTokens = await jsonRequest(`${BASE}/admin/api-tokens`, {
    headers: { authorization: `Bearer ${adminToken}` },
  });
  for (const token of existingTokens.data || []) {
    if (/^(seed-probe|dogpedia-seed-)/.test(token.name)) {
      await fetch(`${BASE}/admin/api-tokens/${token.id}`, {
        method: 'DELETE', headers: { authorization: `Bearer ${adminToken}` },
      });
    }
  }
  const created = await jsonRequest(`${BASE}/admin/api-tokens`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${adminToken}` },
    body: JSON.stringify({ name: `dogpedia-seed-${Date.now()}`, description: 'Temporary seed token', type: 'full-access', duration: null }),
  });
  apiToken = created.data.accessKey;
  createdTokenId = created.data.id;
}

async function revokeToken() {
  if (!createdTokenId || !adminToken) return;
  try {
    await fetch(`${BASE}/admin/api-tokens/${createdTokenId}`, {
      method: 'DELETE',
      headers: { authorization: `Bearer ${adminToken}` },
    });
    console.log('Temporary API token removed.');
  } catch (error) {
    console.warn(`Could not remove the temporary API token: ${error.message}`);
  }
}

const headers = () => ({ 'content-type': 'application/json', authorization: `Bearer ${apiToken}` });

async function api(method, urlPath, data) {
  const response = await fetch(`${BASE}${urlPath}`, {
    method,
    headers: headers(),
    body: data === undefined ? undefined : JSON.stringify({ data }),
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    const details = body.error?.details ? ` ${JSON.stringify(body.error.details)}` : '';
    throw new Error(`${method} ${urlPath}: ${response.status} ${body.error?.name || ''} ${body.error?.message || ''}${details}`);
  }
  return body.data;
}

function query(params) {
  const result = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) if (value !== undefined) result.set(key, String(value));
  return result.toString();
}

async function findBySlug(endpoint, slug, locale) {
  const items = await api('GET', `/api/${endpoint}?${query({
    locale, 'filters[slug][$eq]': slug, 'pagination[pageSize]': 1, status: 'draft',
  })}`);
  return items[0];
}

async function findByName(endpoint, name) {
  const items = await api('GET', `/api/${endpoint}?${query({
    'filters[name][$eq]': name, 'pagination[pageSize]': 1, status: 'draft',
  })}`);
  return items[0];
}

const published = () => new Date().toISOString();

async function upsertLocalized(endpoint, slug, localeData, extra = {}) {
  const english = await findBySlug(endpoint, slug, 'en');
  const enPath = english ? `/api/${endpoint}/${english.documentId}?locale=en` : `/api/${endpoint}?locale=en`;
  const en = await api(english ? 'PUT' : 'POST', enPath, {
    ...localeData.en, ...extra, publishedAt: published(),
  });
  await api('PUT', `/api/${endpoint}/${en.documentId}?locale=uk`, {
    ...localeData.uk, ...extra, publishedAt: published(),
  });
  return en.documentId;
}

async function upsertSingle(endpoint, localeData) {
  let current = null;
  try {
    current = await api('GET', `/api/${endpoint}?locale=en&status=draft`);
  } catch (error) {
    // A single type that has never been created responds with 404.
    if (!error.message.startsWith('GET') || !error.message.includes('404')) throw error;
  }
  // Strapi 5 creates a single type with PUT when it does not exist yet.
  await api('PUT', `/api/${endpoint}?locale=en`, { ...localeData.en, publishedAt: published() });
  await api('PUT', `/api/${endpoint}?locale=uk`, { ...localeData.uk, publishedAt: published() });
}

async function cleanupProbes() {
  const slugs = new Set(['probe-group', 'testova-hrupa', 'probe-breed', 'testova-poroda']);
  for (const endpoint of ['dog-categories', 'dog-breeds']) {
    for (const locale of ['en', 'uk']) {
      const items = await api('GET', `/api/${endpoint}?${query({ locale, 'pagination[pageSize]': 100, status: 'draft' })}`);
      for (const item of items) {
        if (slugs.has(item.slug)) {
          await api('DELETE', `/api/${endpoint}/${item.documentId}?locale=${locale}`);
          console.log(`Removed probe ${endpoint} ${item.slug} (${locale}).`);
        }
      }
    }
  }
  const attrs = await api('GET', `/api/dog-attrs?${query({ 'filters[name][$eq]': 'Probe attr', status: 'draft' })}`);
  for (const attr of attrs) await api('DELETE', `/api/dog-attrs/${attr.documentId}`);
}

async function seed() {
  await authenticate();
  await cleanupProbes();
  console.log(`Seeding ${BASE} …`);

  await upsertSingle('site-setting', siteSettings);
  console.log('site-setting: en/uk');

  const categoryIds = {};
  for (const [key, data] of Object.entries(groups)) {
    categoryIds[key] = await upsertLocalized('dog-categories', key, {
      en: { title: data.en.title, slug: key, description: data.en.description, seo: seo(data.en.title, data.en.description) },
      uk: { title: data.uk.title, slug: key, description: data.uk.description, seo: seo(data.uk.title, data.uk.description) },
    });
  }
  console.log(`dog-categories: ${Object.keys(categoryIds).length} × en/uk`);

  for (const [key, data] of Object.entries(groups)) {
    const fields = {
      en: [
        { name: 'Temperament', value: data.traits.join(', ') },
        { name: 'Exercise', value: data.exercise[0] },
        { name: 'Coat care', value: data.coat[0] },
      ],
      uk: [
        { name: 'Темперамент', value: data.traitsUk.join(', ') },
        { name: 'Фізична активність', value: data.exercise[1] },
        { name: 'Догляд за шерстю', value: data.coat[1] },
      ],
    };
    for (let index = 0; index < fields.en.length; index += 1) {
      // Attribute names repeat per group, so use a unique name for reliable upserts.
      const enName = `${fields.en[index].name} — ${data.en.title}`;
      const ukName = `${fields.uk[index].name} — ${data.uk.title}`;
      const found = await api('GET', `/api/dog-attrs?${query({
        locale: 'en', 'filters[name][$eq]': enName, status: 'draft', 'pagination[pageSize]': 1,
      })}`);
      const payload = {
        en: { name: enName, value: fields.en[index].value },
        uk: { name: ukName, value: fields.uk[index].value },
      };
      if (found.length) {
        await api('PUT', `/api/dog-attrs/${found[0].documentId}?locale=en`, { ...payload.en, order: index + 1, dog_category: categoryIds[key], publishedAt: published() });
        await api('PUT', `/api/dog-attrs/${found[0].documentId}?locale=uk`, { ...payload.uk, order: index + 1, dog_category: categoryIds[key], publishedAt: published() });
      } else {
        const created = await api('POST', '/api/dog-attrs?locale=en', { ...payload.en, order: index + 1, dog_category: categoryIds[key], publishedAt: published() });
        await api('PUT', `/api/dog-attrs/${created.documentId}?locale=uk`, { ...payload.uk, order: index + 1, dog_category: categoryIds[key], publishedAt: published() });
      }
    }
  }
  const attrIds = {};
  for (const key of Object.keys(groups)) {
    const items = await api('GET', `/api/dog-attrs?${query({
      locale: 'en', 'filters[dog_category][slug][$eq]': key, sort: 'order:asc', 'pagination[pageSize]': 100, status: 'draft',
    })}`);
    attrIds[key] = items.map((item) => item.documentId);
  }
  console.log(`dog-attrs: ${Object.values(attrIds).reduce((sum, ids) => sum + ids.length, 0)} × en/uk`);

  const breedIds = {};
  for (let index = 0; index < breedList.length; index += 1) {
    const data = breedPayload(breedList[index], index);
    breedIds[data.slug] = await upsertLocalized('dog-breeds', data.slug, data, {
      dog_category: categoryIds[breedList[index][2]],
      dog_attrs: attrIds[breedList[index][2]] || [],
    });
    if ((index + 1) % 25 === 0) console.log(`dog-breeds: ${index + 1}/${breedList.length}`);
  }

  const postCategoryIds = {};
  for (const category of articleCategories) {
    postCategoryIds[category.slug] = await upsertLocalized('article-categories', category.slug, {
      en: { ...category.en, slug: category.slug }, uk: { ...category.uk, slug: category.slug },
    });
  }
  console.log(`article-categories: ${articleCategories.length} × en/uk`);

  for (const post of posts) {
    await upsertLocalized('posts', post.slug, {
      en: { ...post.en, slug: post.slug, featured: post.featured },
      uk: { ...post.uk, slug: post.slug, featured: post.featured },
    }, { article_category: postCategoryIds[post.category] });
  }
  console.log(`posts: ${posts.length} × en/uk`);

  const guideEndpoints = { health: 'health-topics', nutrition: 'nutrition-guides', training: 'training-guides' };
  for (const [kind, rows] of Object.entries(guides)) {
    for (const row of rows) {
      const extra = { [kind === 'health' ? 'severity' : kind === 'nutrition' ? 'lifeStage' : 'difficulty']: row.level };
      if (kind === 'training') extra.durationMinutes = 15;
      await upsertLocalized(guideEndpoints[kind], row.slug, {
        en: { ...row.en, slug: row.slug }, uk: { ...row.uk, slug: row.slug },
      }, extra);
    }
    console.log(`${guideEndpoints[kind]}: ${rows.length} × en/uk`);
  }

  for (const item of glossary) {
    await upsertLocalized('glossary-terms', item.slug, {
      en: { ...item.en, slug: item.slug }, uk: { ...item.uk, slug: item.slug },
    }, { relatedBreeds: [breedIds['labrador-retriever'], breedIds['german-shepherd']].filter(Boolean) });
  }
  console.log(`glossary-terms: ${glossary.length} × en/uk`);

  for (const item of comparisons) {
    await upsertLocalized('breed-comparisons', item.slug, {
      en: { ...item.en, slug: item.slug }, uk: { ...item.uk, slug: item.slug },
    }, { breeds: item.pair.map((slug) => breedIds[slug]).filter(Boolean) });
  }
  console.log(`breed-comparisons: ${comparisons.length} × en/uk`);

  for (const item of calculators) {
    await upsertLocalized('calculators', item.slug, {
      en: { ...item.en, slug: item.slug }, uk: { ...item.uk, slug: item.slug },
    }, { kind: item.kind });
  }
  console.log(`calculators: ${calculators.length} × en/uk`);

  for (const counter of counters) {
    const found = await findByName('counters', counter.name);
    if (found) await api('PUT', `/api/counters/${found.documentId}`, counter);
    else await api('POST', '/api/counters', counter);
  }
  console.log(`counters: ${counters.length}`);

  const endpoints = ['dog-categories', 'dog-attrs', 'dog-breeds', 'article-categories', 'posts',
    'health-topics', 'nutrition-guides', 'training-guides', 'glossary-terms', 'breed-comparisons', 'calculators'];
  const counts = {};
  for (const endpoint of endpoints) {
    const response = await fetch(`${BASE}/api/${endpoint}?locale=en&pagination[pageSize]=1`);
    const payload = await response.json();
    counts[endpoint] = payload.meta?.pagination?.total ?? 0;
  }
  console.log('Published entries (en):', JSON.stringify(counts));
  console.log('Done. Rebuild the Astro site: cd frontend && npm run build');
}

try {
  await seed();
} finally {
  await revokeToken();
}
