import type { Locale } from './i18n';
import { StrapiHttpError, strapiGet, strapiGetAll, withFallback } from './strapi';
import {
  articles,
  breeds,
  calculators,
  categories,
  categoryAttrs,
  comparisons,
  glossary,
  healthTopics,
  nutritionGuides,
  pick,
  siteSettings,
  trainingGuides,
} from '../data/fixtures';

const listParams = (
  locale: Locale,
  populate: string[] = [],
  extra: Record<string, string | number | boolean | undefined> = {},
) => ({
  locale,
  'pagination[pageSize]': 100,
  populate,
  ...extra,
});

const bySlug = (
  locale: Locale,
  slug: string,
  populate: string[] = [],
  extra: Record<string, string | number | boolean | undefined> = {},
) => ({
  locale,
  'filters[slug][$eq]': slug,
  'pagination[pageSize]': 1,
  populate,
  ...extra,
});

function orFallback<T>(remote: T | null | undefined, fallback: () => T): T {
  if (Array.isArray(remote) ? remote.length > 0 : remote) return remote as T;
  return fallback();
}

export async function getSiteSettings(locale: Locale) {
  const data = await withFallback(
    'site-setting',
    async () => {
      try {
        return await strapiGet<any>('site-setting', { locale, populate: ['seo', 'heroCover'] });
      } catch (error) {
        // Strapi returns 404 for a single type that has not been created yet.
        if (error instanceof StrapiHttpError && error.status === 404) return null;
        throw error;
      }
    },
    () => pick([siteSettings], locale)[0],
  );
  return orFallback(data, () => pick([siteSettings], locale)[0]);
}

export async function getCategories(locale: Locale) {
  const data = await withFallback(
    'dog-categories',
    () => strapiGetAll<any>('dog-categories', listParams(locale, ['cover', 'seo'], { sort: 'title:asc' })),
    () => pick(categories, locale),
  );
  return orFallback(data, () => pick(categories, locale));
}

export async function getCategory(slug: string, locale: Locale) {
  const all = await getCategories(locale);
  return all.find((item) => item.slug === slug);
}

export async function getCategoryAttrs(categorySlug: string, locale: Locale) {
  const fallback = () => {
    const entry = categoryAttrs[categorySlug];
    if (!entry) return [];
    return locale === 'uk' ? entry.uk : entry.en;
  };
  if (!categorySlug) return fallback();

  const data = await withFallback(
    'dog-attrs',
    () => strapiGetAll<any>('dog-attrs', listParams(locale, [], {
      'filters[dog_category][slug][$eq]': categorySlug,
      sort: 'order:asc',
    })),
    fallback,
  );
  if (!Array.isArray(data) || data.length === 0) return fallback();
  return data.map((item) => ({ name: item.name, value: item.value }));
}

export async function getBreeds(locale: Locale) {
  const data = await withFallback(
    'dog-breeds',
    () => strapiGetAll<any>('dog-breeds', listParams(locale, ['cover', 'gallery', 'seo', 'dog_category', 'dog_attrs'], { sort: 'title:asc' })),
    () => pick(breeds, locale),
  );
  return orFallback(data, () => pick(breeds, locale));
}

export async function getBreed(slug: string, locale: Locale) {
  const all = await getBreeds(locale);
  return all.find((item) => item.slug === slug);
}

export async function getArticles(locale: Locale) {
  const data = await withFallback(
    'posts',
    () => strapiGetAll<any>('posts', listParams(locale, ['cover', 'article_category', 'seo'], { sort: 'publishedAt:desc' })),
    () => pick(articles, locale),
  );
  return orFallback(data, () => pick(articles, locale));
}

export async function getArticle(slug: string, locale: Locale) {
  const all = await getArticles(locale);
  return all.find((item) => item.slug === slug);
}

type GuideKind = 'health' | 'nutrition' | 'training';

const guideConfig: Record<GuideKind, { endpoint: string; label: string; fallback: typeof healthTopics }> = {
  health: { endpoint: 'health-topics', label: 'health-topics', fallback: healthTopics },
  nutrition: { endpoint: 'nutrition-guides', label: 'nutrition-guides', fallback: nutritionGuides },
  training: { endpoint: 'training-guides', label: 'training-guides', fallback: trainingGuides },
};

export async function getGuides(kind: GuideKind, locale: Locale) {
  const config = guideConfig[kind];
  const data = await withFallback(
    config.label,
    () => strapiGetAll<any>(config.endpoint, listParams(locale, ['cover', 'seo'], { sort: 'title:asc' })),
    () => pick(config.fallback, locale),
  );
  return orFallback(data, () => pick(config.fallback, locale));
}

export async function getGuide(kind: GuideKind, slug: string, locale: Locale) {
  const all = await getGuides(kind, locale);
  return all.find((item) => item.slug === slug);
}

export async function getGlossary(locale: Locale) {
  const data = await withFallback(
    'glossary-terms',
    () => strapiGetAll<any>('glossary-terms', listParams(locale, ['seo'], { sort: 'term:asc' })),
    () => pick(glossary, locale),
  );
  return orFallback(data, () => pick(glossary, locale));
}

export async function getComparisons(locale: Locale) {
  const data = await withFallback(
    'breed-comparisons',
    () => strapiGetAll<any>('breed-comparisons', listParams(locale, ['breeds', 'seo'])),
    () => pick(comparisons, locale),
  );
  return orFallback(data, () => pick(comparisons, locale));
}

export async function getCalculators(locale: Locale) {
  const data = await withFallback(
    'calculators',
    () => strapiGetAll<any>('calculators', listParams(locale, ['seo'])),
    () => pick(calculators, locale),
  );
  return orFallback(data, () => pick(calculators, locale));
}

export async function getCalculator(slug: string, locale: Locale) {
  const all = await getCalculators(locale);
  return all.find((item) => item.slug === slug);
}

export function categoryOf(breed: any, categoriesList: any[]) {
  const relation = breed?.dog_category;
  if (!relation) return undefined;
  if (typeof relation === 'object') return relation;
  return categoriesList.find((category) => category.slug === relation || category.documentId === relation);
}

export function categoryLabel(breed: any, categoriesList: any[]): string {
  const relation = breed?.dog_category ?? breed?.category;
  if (!relation) return '';
  if (typeof relation === 'object') return relation.title || '';
  const match = categoriesList.find((category) => category.slug === relation || category.documentId === relation);
  return match?.title || '';
}

// Kept for parity with the Strapi query layer; unused by local fixtures.
export const detailParams = bySlug;
