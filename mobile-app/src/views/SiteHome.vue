<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>
          <span class="brand-mark" aria-hidden="true">🐾</span>
          Dogpedia
        </ion-title>
        <ion-buttons slot="end">
          <ion-button aria-label="Перемкнути тему" fill="clear" @click="toggleColorTheme">
            <ion-icon
              slot="icon-only"
              :icon="theme === 'dark' ? sunnyOutline : moonOutline"
              aria-hidden="true"
            />
          </ion-button>
          <ion-segment class="locale-switch" :value="locale" @ionChange="setLocale">
            <ion-segment-button value="en"><ion-label>EN</ion-label></ion-segment-button>
            <ion-segment-button value="uk"><ion-label>UK</ion-label></ion-segment-button>
          </ion-segment>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <div class="page">
        <section class="hero card">
          <p class="eyebrow">База знань про собак</p>
          <h1>Породи, догляд і здоровʼя</h1>
          <p class="muted">Усе, що опубліковано в Strapi, доступне тут просто зараз.</p>
          <div class="hero-stats">
            <span><strong>{{ breeds.length }}</strong> порід</span>
            <span><strong>{{ posts.length }}</strong> статей</span>
            <span><strong>{{ terms.length }}</strong> термінів</span>
          </div>
        </section>

        <ion-searchbar
          class="searchbar"
          :value="query"
          placeholder="Пошук за назвою або словом"
          @ionInput="query = $event.detail.value || ''"
        />

        <ion-segment class="kind-switch" :value="kind" @ionChange="setKind">
          <ion-segment-button value="breeds"><ion-label>Породи</ion-label></ion-segment-button>
          <ion-segment-button value="posts"><ion-label>Статті</ion-label></ion-segment-button>
          <ion-segment-button value="glossary"><ion-label>Глосарій</ion-label></ion-segment-button>
        </ion-segment>

        <ion-select
          v-if="kind === 'breeds'"
          class="category-select"
          aria-label="Група порід"
          label="Група порід"
          label-placement="stacked"
          fill="solid"
          :value="category"
          :interface-options="{ header: 'Група порід' }"
          @ionChange="setCategory"
        >
          <ion-select-option value="">Усі групи</ion-select-option>
          <ion-select-option v-for="group in categories" :key="group.slug" :value="group.slug">
            {{ group.title }}
          </ion-select-option>
        </ion-select>

        <div v-if="loading" class="state"><ion-spinner name="dots" color="primary" /></div>
        <ion-alert
          v-else-if="error"
          :is-open="true"
          header="Не вдалося завантажити"
          :message="error"
          :buttons="['Закрити']"
          @didDismiss="error = ''"
        />
        <template v-else>
          <div class="section-heading">
            <h2>{{ sectionTitle }}</h2>
            <span class="count-pill">{{ visibleCount }}</span>
          </div>

          <template v-if="kind === 'breeds'">
            <ion-list v-if="visibleBreeds.length" inset>
              <ion-item
                v-for="breed in visibleBreeds"
                :key="breed.documentId"
                button
                detail
                @click="navigateToBreed($event, breed.slug)"
              >
                <div slot="start" class="avatar" aria-hidden="true">
                  {{ (breed.title || breed.name || '?').slice(0, 1) }}
                </div>
                <ion-label class="ion-text-wrap">
                  <h3>{{ breed.title || breed.name }}</h3>
                  <p>{{ breed.origin || 'Походження не вказане' }} · {{ breed.size || '—' }}</p>
                </ion-label>
              </ion-item>
            </ion-list>
            <div v-else class="card empty-state">
              <strong>Порід не знайдено</strong>
              <span>Спробуйте інший запит або групу.</span>
            </div>
          </template>

          <template v-else-if="kind === 'posts'">
            <ion-list v-if="filteredPosts.length" inset>
              <ion-item
                v-for="post in filteredPosts"
                :key="post.documentId"
                button
                detail
                @click="navigateToArticle($event, post.slug)"
              >
                <ion-label class="ion-text-wrap">
                  <h3>{{ post.title }}</h3>
                  <p>{{ post.excerpt || 'Опис відсутній' }}</p>
                </ion-label>
              </ion-item>
            </ion-list>
            <div v-else class="card empty-state">
              <strong>Статей не знайдено</strong>
              <span>Змініть запит або локаль.</span>
            </div>
          </template>

          <template v-else>
            <ion-list v-if="filteredTerms.length" inset>
              <ion-item
                v-for="term in filteredTerms"
                :key="term.documentId"
                button
                detail
                @click="navigateToTerm($event, term.slug)"
              >
                <ion-label class="ion-text-wrap">
                  <h3>{{ term.term }}</h3>
                  <p>{{ blocksToText(term.definition).slice(0, 140) || 'Визначення відсутнє' }}</p>
                </ion-label>
              </ion-item>
            </ion-list>
            <div v-else class="card empty-state">
              <strong>Термінів не знайдено</strong>
              <span>Змініть запит або локаль.</span>
            </div>
          </template>
        </template>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonAlert,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonPage,
  IonSearchbar,
  IonSegment,
  IonSegmentButton,
  IonSelect,
  IonSelectOption,
  IonSpinner,
  IonTitle,
  IonToolbar,
} from '@ionic/vue';
import { moonOutline, sunnyOutline } from 'ionicons/icons';
import { computed, onMounted, ref, watch } from 'vue';
import { useRouter } from 'vue-router';

import { blocksToText, listEntries, loadSettings, saveSettings, errorMessage, type Locale } from '../services/strapi';
import { toggleTheme } from '../services/theme';

const router = useRouter();
const settings = loadSettings();
const locale = ref<Locale>(settings.locale);
const theme = ref(settings.theme);
const kind = ref<'breeds' | 'posts' | 'glossary'>('breeds');
const query = ref('');
const category = ref('');
const loading = ref(false);
const error = ref('');
const breeds = ref<any[]>([]);
const posts = ref<any[]>([]);
const terms = ref<any[]>([]);

const categories = computed(() => {
  const map = new Map<string, string>();
  for (const breed of breeds.value) {
    const group = breed.dog_category;
    const slug = typeof group === 'object' ? group?.slug : group;
    const title = typeof group === 'object' ? group?.title || slug : slug;
    if (slug) map.set(slug, title);
  }
  return [...map].map(([slug, title]) => ({ slug, title }));
});

const matches = (value: string) => value.toLocaleLowerCase().includes(query.value.trim().toLocaleLowerCase());

const visibleBreeds = computed(() =>
  breeds.value.filter((breed) => {
    if (category.value) {
      const group = breed.dog_category;
      const slug = typeof group === 'object' ? group?.slug : group;
      if (slug !== category.value) return false;
    }
    return !query.value.trim() || matches(`${breed.title || ''} ${breed.origin || ''}`);
  }),
);
const filteredPosts = computed(() => posts.value.filter((post) => !query.value.trim() || matches(post.title || '')));
const filteredTerms = computed(() => terms.value.filter((term) => !query.value.trim() || matches(term.term || '')));

const sectionTitle = computed(() =>
  kind.value === 'breeds' ? 'Породи' : kind.value === 'posts' ? 'Статті' : 'Глосарій',
);
const visibleCount = computed(() =>
  kind.value === 'breeds'
    ? visibleBreeds.value.length
    : kind.value === 'posts'
      ? filteredPosts.value.length
      : filteredTerms.value.length,
);

async function load() {
  loading.value = true;
  error.value = '';
  try {
    const [b, p, t] = await Promise.all([
      listEntries('dog-breeds', {
        locale: locale.value,
        status: 'published',
        titleField: 'title',
        populate: ['dog_category'],
      }),
      listEntries('posts', { locale: locale.value, status: 'published', titleField: 'title' }),
      listEntries('glossary-terms', { locale: locale.value, status: 'published', titleField: 'term' }),
    ]);
    breeds.value = b;
    posts.value = p;
    terms.value = t;
  } catch (cause) {
    error.value = errorMessage(cause);
  } finally {
    loading.value = false;
  }
}

function navigateToBreed(event: MouseEvent, slug: string) {
  (event.currentTarget as HTMLElement | null)?.blur();
  router.push(`/site/breed/${slug}`);
}

function navigateToArticle(event: MouseEvent, slug: string) {
  (event.currentTarget as HTMLElement | null)?.blur();
  router.push(`/site/article/${slug}`);
}

function navigateToTerm(event: MouseEvent, slug: string) {
  (event.currentTarget as HTMLElement | null)?.blur();
  router.push(`/site/glossary/${slug}`);
}

function setKind(event: CustomEvent) {
  const value = event.detail.value as 'breeds' | 'posts' | 'glossary' | undefined;
  if (value) kind.value = value;
}

function setCategory(event: CustomEvent) {
  category.value = String(event.detail.value || '');
}

function toggleColorTheme() {
  theme.value = toggleTheme();
}

function setLocale(event: CustomEvent) {
  const value = event.detail.value as Locale;
  if (value && value !== locale.value) {
    locale.value = value;
    saveSettings({ ...loadSettings(), locale: value });
  }
}

watch(locale, load);
onMounted(load);
</script>

<style scoped>
.brand-mark {
  font-size: 1.15rem;
  margin-right: 0.35rem;
}

.locale-switch {
  width: 132px;
  min-height: 34px;
}

.hero {
  background: linear-gradient(140deg, var(--app-surface) 55%, var(--app-surface-soft));
  padding: 1.35rem 1.2rem;
}

.hero h1 {
  font-size: 1.6rem;
  line-height: 1.15;
  letter-spacing: -0.03em;
  margin: 0 0 0.5rem;
}

.hero p:not(.eyebrow) {
  font-size: 0.92rem;
  margin-bottom: 1rem;
}

.hero-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.hero-stats span {
  background: var(--app-surface);
  border: 1px solid var(--app-border);
  border-radius: 999px;
  color: var(--app-muted);
  font-size: 0.76rem;
  padding: 4px 10px;
}

.hero-stats strong {
  color: var(--ion-color-primary);
  font-size: 0.86rem;
}

.kind-switch {
  margin-bottom: 0.9rem;
}

.category-select {
  margin-bottom: 0.9rem;
}

.avatar {
  align-items: center;
  background: var(--app-surface-soft);
  border-radius: 12px;
  color: var(--ion-color-primary);
  display: flex;
  font-size: 1rem;
  font-weight: 800;
  height: 42px;
  justify-content: center;
  margin-right: 0.8rem;
  width: 42px;
}

ion-item h3 {
  font-size: 0.95rem;
  font-weight: 700;
  margin: 0 0 2px;
}

ion-item p {
  color: var(--app-muted);
  font-size: 0.8rem;
  margin: 0;
}
</style>
