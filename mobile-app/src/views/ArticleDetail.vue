<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/site" text="Назад" />
        </ion-buttons>
        <ion-title>Стаття</ion-title>
        <ion-buttons slot="end">
          <ion-button aria-label="Перемкнути тему" fill="clear" @click="toggleColorTheme">
            <ion-icon
              slot="icon-only"
              :icon="theme === 'dark' ? sunnyOutline : moonOutline"
              aria-hidden="true"
            />
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding">
      <div class="page">
        <div v-if="loading" class="state"><ion-spinner name="dots" color="primary" /></div>
        <template v-else-if="article">
          <section class="card hero">
            <p class="eyebrow">{{ categoryTitle || 'Стаття' }}</p>
            <h1>{{ article.title }}</h1>
            <p v-if="article.excerpt" class="lead">{{ article.excerpt }}</p>
            <img v-if="coverUrl" class="cover" :src="coverUrl" alt="" loading="lazy" decoding="async" />
          </section>

          <section class="card">
            <h2>Текст статті</h2>
            <p class="body">{{ body || 'Текст статті ще не доданий.' }}</p>
          </section>

          <p class="source">Локаль: {{ locale.toUpperCase() }} · documentId: {{ article.documentId }}</p>
        </template>
        <ion-alert
          v-else
          :is-open="true"
          header="Статтю не знайдено"
          :message="error || 'Спробуйте іншу локаль або оновіть список.'"
          :buttons="['Закрити']"
          @didDismiss="router.push('/site')"
        />
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonAlert,
  IonBackButton,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonPage,
  IonSpinner,
  IonTitle,
  IonToolbar,
} from '@ionic/vue';
import { moonOutline, sunnyOutline } from 'ionicons/icons';
import { computed, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import { blocksToText, errorMessage, getBySlug, loadSettings } from '../services/strapi';
import { toggleTheme } from '../services/theme';

const route = useRoute();
const router = useRouter();
const settings = loadSettings();
const locale = settings.locale;
const theme = ref(settings.theme);
const article = ref<any>(null);
const loading = ref(true);
const error = ref('');

const body = computed(() => blocksToText(article.value?.description || article.value?.body));
const categoryTitle = computed(() => {
  const category = article.value?.article_category;
  if (!category) return '';
  return typeof category === 'object' ? category.title || category.slug || '' : String(category);
});
const coverUrl = computed(() => {
  const cover = article.value?.cover;
  const url = typeof cover === 'object' ? cover?.url : null;
  if (!url) return '';
  try {
    return new URL(url, `${settings.url.replace(/\/+$/, '')}/`).toString();
  } catch {
    return '';
  }
});

function toggleColorTheme() {
  theme.value = toggleTheme();
}

onMounted(async () => {
  try {
    article.value = (await getBySlug('posts', String(route.params.slug), locale, [
      'cover',
      'article_category',
    ])) || null;
  } catch (cause) {
    error.value = errorMessage(cause);
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
.hero {
  background: linear-gradient(140deg, var(--app-surface) 55%, var(--app-surface-soft));
  padding: 1.4rem 1.2rem;
}

.hero h1 {
  font-size: 1.7rem;
  line-height: 1.12;
  letter-spacing: -0.03em;
  margin: 0 0 0.6rem;
}

.lead {
  color: var(--app-muted);
  font-size: 0.94rem;
  line-height: 1.55;
  margin: 0;
}

.cover {
  border-radius: 12px;
  margin-top: 1rem;
  width: 100%;
}

.body {
  color: var(--app-muted);
  font-size: 0.94rem;
  line-height: 1.65;
  margin: 0;
  white-space: pre-line;
}

.source {
  color: var(--app-muted);
  font-size: 0.72rem;
  margin: 1.25rem 0 0;
  text-align: center;
  word-break: break-all;
}
</style>
