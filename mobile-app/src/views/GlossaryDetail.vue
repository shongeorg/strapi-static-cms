<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/site" text="Назад" />
        </ion-buttons>
        <ion-title>Глосарій</ion-title>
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
        <template v-else-if="term">
          <section class="card hero">
            <div class="hero-icon" aria-hidden="true">📖</div>
            <p class="eyebrow">Термін</p>
            <h1>{{ term.term }}</h1>
            <p class="source-inline">/{{ term.slug }}</p>
          </section>

          <section class="card">
            <h2>Визначення</h2>
            <p class="body">{{ definition || 'Визначення ще не додане.' }}</p>
          </section>

          <section v-if="relatedBreeds.length" class="card">
            <h2>Повʼязані породи</h2>
            <ion-list inset>
              <ion-item
                v-for="breed in relatedBreeds"
                :key="breed.documentId || breed.slug"
                button
                detail
                @click="navigateToBreed($event, breed.slug)"
              >
                <ion-label>{{ breed.title || breed.name || breed.slug }}</ion-label>
              </ion-item>
            </ion-list>
          </section>

          <p class="source">Локаль: {{ locale.toUpperCase() }} · documentId: {{ term.documentId }}</p>
        </template>
        <ion-alert
          v-else
          :is-open="true"
          header="Термін не знайдено"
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
  IonItem,
  IonLabel,
  IonList,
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
const term = ref<any>(null);
const loading = ref(true);
const error = ref('');

const definition = computed(() => blocksToText(term.value?.definition));
const relatedBreeds = computed<any[]>(() =>
  Array.isArray(term.value?.relatedBreeds) ? term.value.relatedBreeds : [],
);

function toggleColorTheme() {
  theme.value = toggleTheme();
}

function navigateToBreed(event: MouseEvent, slug: string) {
  (event.currentTarget as HTMLElement | null)?.blur();
  router.push(`/site/breed/${slug}`);
}

onMounted(async () => {
  try {
    term.value = (await getBySlug('glossary-terms', String(route.params.slug), locale, [
      'relatedBreeds',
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
  position: relative;
  background: linear-gradient(140deg, var(--app-surface) 55%, var(--app-surface-soft));
  padding: 1.4rem 1.2rem;
}

.hero-icon {
  position: absolute;
  right: 0.8rem;
  top: 0.6rem;
  font-size: 2.2rem;
  opacity: 0.15;
}

.hero h1 {
  font-size: 1.75rem;
  line-height: 1.1;
  letter-spacing: -0.03em;
  margin: 0;
}

.source-inline {
  color: var(--app-muted);
  font-size: 0.78rem;
  margin: 0.4rem 0 0;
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
