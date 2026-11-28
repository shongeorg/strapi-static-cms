<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start"><ion-back-button default-href="/site" text="Назад" /></ion-buttons>
        <ion-title>Порода</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding">
      <div class="page">
        <div v-if="loading" class="state"><ion-spinner name="dots" color="primary" /></div>
        <template v-else-if="breed">
          <section class="card hero">
            <div class="hero-icon" aria-hidden="true">🐾</div>
            <p class="eyebrow">{{ groupTitle || 'Порода' }}</p>
            <h1>{{ breed.title || breed.name }}</h1>
            <p class="lead">{{ breed.description }}</p>
            <div v-if="temperaments.length" class="tag-row">
              <ion-chip v-for="value in temperaments" :key="value">
                <ion-label>{{ value }}</ion-label>
              </ion-chip>
            </div>
          </section>

          <section class="card">
            <h2>Короткі факти</h2>
            <div class="fact-grid">
              <div v-if="breed.origin" class="fact">
                <span>Походження</span>
                <strong>{{ breed.origin }}</strong>
              </div>
              <div v-if="breed.size" class="fact">
                <span>Розмір</span>
                <strong>{{ breed.size }}</strong>
              </div>
              <div v-if="breed.weightKg" class="fact">
                <span>Вага</span>
                <strong>{{ breed.weightKg }} кг</strong>
              </div>
              <div v-if="breed.heightCm" class="fact">
                <span>Висота</span>
                <strong>{{ breed.heightCm }} см</strong>
              </div>
              <div v-if="breed.lifeSpan" class="fact">
                <span>Тривалість життя</span>
                <strong>{{ breed.lifeSpan }}</strong>
              </div>
              <div v-if="typeof breed.energy === 'number'" class="fact">
                <span>Активність</span>
                <strong>{{ breed.energy }} / 5</strong>
              </div>
            </div>
          </section>

          <section class="card">
            <h2>Догляд</h2>
            <p class="care">{{ blocksToText(breed.care) || 'Інформація ще не додана.' }}</p>
          </section>

          <p class="source">Локаль: {{ locale.toUpperCase() }} · documentId: {{ breed.documentId }}</p>
        </template>
        <ion-alert
          v-else
          :is-open="true"
          header="Породу не знайдено"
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
  IonButtons,
  IonChip,
  IonContent,
  IonHeader,
  IonLabel,
  IonPage,
  IonSpinner,
  IonTitle,
  IonToolbar,
} from '@ionic/vue';
import { computed, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import { blocksToText, errorMessage, getBySlug, loadSettings } from '../services/strapi';

const route = useRoute();
const router = useRouter();
const locale = loadSettings().locale;
const breed = ref<any>(null);
const loading = ref(true);
const error = ref('');

const temperaments = computed<string[]>(() =>
  Array.isArray(breed.value?.temperaments) ? breed.value.temperaments : [],
);
const groupTitle = computed(() => {
  const group = breed.value?.dog_category;
  if (!group) return breed.value?.origin || '';
  return typeof group === 'object' ? group.title || group.slug || '' : String(group);
});

onMounted(async () => {
  try {
    breed.value = (await getBySlug('dog-breeds', String(route.params.slug), locale)) || null;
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
  overflow: hidden;
  padding: 1.4rem 1.2rem;
}

.hero-icon {
  position: absolute;
  right: 0.75rem;
  top: 0.5rem;
  font-size: 2.4rem;
  opacity: 0.15;
}

.hero h1 {
  font-size: 1.75rem;
  line-height: 1.1;
  letter-spacing: -0.03em;
  margin: 0 0 0.6rem;
}

.lead {
  color: var(--app-muted);
  font-size: 0.94rem;
  line-height: 1.55;
  margin: 0;
}

.tag-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-top: 1rem;
}

.fact-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.65rem;
}

.fact {
  background: var(--ion-background-color);
  border: 1px solid var(--app-border);
  border-radius: 10px;
  padding: 0.7rem 0.8rem;
}

.fact span {
  color: var(--app-muted);
  display: block;
  font-size: 0.72rem;
  margin-bottom: 0.15rem;
}

.fact strong {
  font-size: 0.9rem;
}

.care {
  color: var(--app-muted);
  font-size: 0.92rem;
  line-height: 1.6;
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
