export type FieldKind = 'text' | 'textarea' | 'select' | 'number' | 'toggle' | 'chips' | 'blocks';

export interface FieldDef {
  key: string;
  label: string;
  kind: FieldKind;
  options?: string[];
  placeholder?: string;
  min?: number;
  max?: number;
}

export interface ContentType {
  id: string;
  endpoint: string;
  uid: string;
  label: string;
  titleField: string;
  fields: FieldDef[];
}

export const CONTENT_TYPES: ContentType[] = [
  {
    id: 'dog-breeds',
    endpoint: 'dog-breeds',
    uid: 'api::dog-breed.dog-breed',
    label: 'Породи',
    titleField: 'title',
    fields: [
      { key: 'title', label: 'Назва', kind: 'text' },
      { key: 'slug', label: 'Slug', kind: 'text', placeholder: 'labrador-retriever' },
      { key: 'description', label: 'Опис', kind: 'textarea' },
      { key: 'origin', label: 'Походження', kind: 'text' },
      { key: 'size', label: 'Розмір', kind: 'select', options: ['toy', 'small', 'medium', 'large', 'giant'] },
      { key: 'weightKg', label: 'Вага (кг)', kind: 'number' },
      { key: 'heightCm', label: 'Висота (см)', kind: 'number' },
      { key: 'lifeSpan', label: 'Тривалість життя', kind: 'text' },
      { key: 'energy', label: 'Активність (1–5)', kind: 'number', min: 1, max: 5 },
      { key: 'goodWithKids', label: 'Добре з дітьми', kind: 'toggle' },
      { key: 'temperaments', label: 'Риси (через кому)', kind: 'chips' },
      { key: 'care', label: 'Догляд (абзаци)', kind: 'blocks' },
    ],
  },
  {
    id: 'posts',
    endpoint: 'posts',
    uid: 'api::post.post',
    label: 'Статті',
    titleField: 'title',
    fields: [
      { key: 'title', label: 'Заголовок', kind: 'text' },
      { key: 'slug', label: 'Slug', kind: 'text' },
      { key: 'excerpt', label: 'Короткий опис', kind: 'textarea' },
      { key: 'featured', label: 'Рекомендована', kind: 'toggle' },
      { key: 'description', label: 'Текст статті (абзаци)', kind: 'blocks' },
    ],
  },
  {
    id: 'glossary-terms',
    endpoint: 'glossary-terms',
    uid: 'api::glossary-term.glossary-term',
    label: 'Глосарій',
    titleField: 'term',
    fields: [
      { key: 'term', label: 'Термін', kind: 'text' },
      { key: 'slug', label: 'Slug', kind: 'text' },
      { key: 'definition', label: 'Визначення (абзаци)', kind: 'blocks' },
    ],
  },
  {
    id: 'health-topics',
    endpoint: 'health-topics',
    uid: 'api::health-topic.health-topic',
    label: 'Здоровʼя',
    titleField: 'title',
    fields: [
      { key: 'title', label: 'Заголовок', kind: 'text' },
      { key: 'slug', label: 'Slug', kind: 'text' },
      { key: 'summary', label: 'Короткий опис', kind: 'textarea' },
      { key: 'severity', label: 'Терміновість', kind: 'select', options: ['prevention', 'routine', 'urgent', 'emergency'] },
      { key: 'body', label: 'Текст (абзаци)', kind: 'blocks' },
    ],
  },
  {
    id: 'nutrition-guides',
    endpoint: 'nutrition-guides',
    uid: 'api::nutrition-guide.nutrition-guide',
    label: 'Харчування',
    titleField: 'title',
    fields: [
      { key: 'title', label: 'Заголовок', kind: 'text' },
      { key: 'slug', label: 'Slug', kind: 'text' },
      { key: 'summary', label: 'Короткий опис', kind: 'textarea' },
      { key: 'lifeStage', label: 'Вік', kind: 'select', options: ['puppy', 'adult', 'senior', 'all'] },
      { key: 'body', label: 'Текст (абзаци)', kind: 'blocks' },
    ],
  },
  {
    id: 'training-guides',
    endpoint: 'training-guides',
    uid: 'api::training-guide.training-guide',
    label: 'Дресирування',
    titleField: 'title',
    fields: [
      { key: 'title', label: 'Заголовок', kind: 'text' },
      { key: 'slug', label: 'Slug', kind: 'text' },
      { key: 'summary', label: 'Короткий опис', kind: 'textarea' },
      { key: 'difficulty', label: 'Складність', kind: 'select', options: ['beginner', 'intermediate', 'advanced'] },
      { key: 'durationMinutes', label: 'Тривалість (хв)', kind: 'number' },
      { key: 'body', label: 'Текст (абзаци)', kind: 'blocks' },
    ],
  },
  {
    id: 'breed-comparisons',
    endpoint: 'breed-comparisons',
    uid: 'api::breed-comparison.breed-comparison',
    label: 'Порівняння',
    titleField: 'title',
    fields: [
      { key: 'title', label: 'Заголовок', kind: 'text' },
      { key: 'slug', label: 'Slug', kind: 'text' },
      { key: 'summary', label: 'Короткий опис', kind: 'textarea' },
      { key: 'notes', label: 'Нотатки (абзаци)', kind: 'blocks' },
    ],
  },
  {
    id: 'calculators',
    endpoint: 'calculators',
    uid: 'api::calculator.calculator',
    label: 'Калькулятори',
    titleField: 'title',
    fields: [
      { key: 'title', label: 'Заголовок', kind: 'text' },
      { key: 'slug', label: 'Slug', kind: 'text' },
      { key: 'kind', label: 'Тип', kind: 'select', options: ['food', 'age', 'exercise'] },
      { key: 'description', label: 'Опис (абзаци)', kind: 'blocks' },
    ],
  },
  {
    id: 'dog-categories',
    endpoint: 'dog-categories',
    uid: 'api::dog-category.dog-category',
    label: 'Групи порід',
    titleField: 'title',
    fields: [
      { key: 'title', label: 'Назва', kind: 'text' },
      { key: 'slug', label: 'Slug', kind: 'text' },
      { key: 'description', label: 'Опис', kind: 'textarea' },
    ],
  },
  {
    id: 'article-categories',
    endpoint: 'article-categories',
    uid: 'api::article-category.article-category',
    label: 'Категорії статей',
    titleField: 'title',
    fields: [
      { key: 'title', label: 'Назва', kind: 'text' },
      { key: 'slug', label: 'Slug', kind: 'text' },
      { key: 'description', label: 'Опис', kind: 'textarea' },
    ],
  },
];

export function contentTypeById(id: string): ContentType | undefined {
  return CONTENT_TYPES.find((type) => type.id === id);
}
