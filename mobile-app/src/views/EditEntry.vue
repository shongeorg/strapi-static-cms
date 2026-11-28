<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/admin" text="Назад" />
        </ion-buttons>
        <ion-title>{{ isNew ? 'Новий запис' : 'Редагування' }}</ion-title>
        <ion-buttons slot="end">
          <ion-button aria-label="Перемкнути тему" fill="clear" @click="toggleColorTheme">
            <ion-icon
              slot="icon-only"
              :icon="theme === 'dark' ? sunnyOutline : moonOutline"
              aria-hidden="true"
            />
          </ion-button>
          <ion-button aria-label="Зберегти" fill="clear" :disabled="saving" @click="confirmOpen = true">
            <ion-icon slot="icon-only" :icon="saveOutline" aria-hidden="true" />
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <div class="page">
        <div class="intro">
          <span class="type-pill">{{ typeLabel }}</span>
          <span class="locale-pill">{{ locale.toUpperCase() }}</span>
          <span class="doc-id">{{ isNew ? 'новий запис' : documentId }}</span>
        </div>

        <div v-if="loading" class="state"><ion-spinner name="dots" color="primary" /></div>
        <template v-else>
          <form id="entry-form" @submit.prevent="confirmOpen = true" aria-labelledby="editor-heading">
            <h1 id="editor-heading" class="visually-hidden">Форма редагування</h1>

            <section class="card">
              <h2>Вміст запису</h2>

              <div v-for="field in fields" :key="field.key" class="field">
                <ion-text v-if="showError(field.key)" color="danger" class="field-error">
                  <small>{{ errors[field.key] }}</small>
                </ion-text>

                <template v-if="field.kind === 'toggle'">
                  <ion-item lines="none" class="field-item toggle-item">
                    <ion-label>{{ field.label }}</ion-label>
                    <ion-toggle
                      :checked="Boolean(form[field.key])"
                      @ionChange="setValue(field.key, $event.detail.checked)"
                    />
                  </ion-item>
                </template>

                <template v-else-if="field.kind === 'select'">
                  <ion-select
                    :label="field.label"
                    label-placement="stacked"
                    fill="solid"
                    :value="form[field.key] || ''"
                    @ionChange="setValue(field.key, $event.detail.value)"
                  >
                    <ion-select-option value="">— не вказано —</ion-select-option>
                    <ion-select-option v-for="option in field.options" :key="option" :value="option">
                      {{ option }}
                    </ion-select-option>
                  </ion-select>
                </template>

                <template v-else-if="field.kind === 'textarea' || field.kind === 'blocks'">
                  <ion-textarea
                    :label="field.label"
                    label-placement="stacked"
                    fill="solid"
                    auto-grow
                    :rows="field.kind === 'blocks' ? 7 : 3"
                    :value="String(form[field.key] ?? '')"
                    :placeholder="field.placeholder"
                    @ionInput="setValue(field.key, $event.detail.value)"
                  />
                </template>

                <template v-else>
                  <ion-input
                    :label="field.label"
                    label-placement="stacked"
                    fill="solid"
                    :type="field.kind === 'number' ? 'number' : 'text'"
                    :min="field.min"
                    :max="field.max"
                    :value="String(form[field.key] ?? '')"
                    :placeholder="field.placeholder"
                    @ionInput="setValue(field.key, $event.detail.value)"
                  />
                </template>
              </div>
            </section>

            <section class="card publish-card">
              <ion-item lines="none" class="field-item">
                <ion-label>
                  <h2>Опублікувати</h2>
                  <p>Зніміть прапорець, щоб зберегти як чернетку</p>
                </ion-label>
                <ion-toggle :checked="published" @ionChange="published = $event.detail.checked" />
              </ion-item>
            </section>

            <ion-button class="action-button" type="submit" expand="block" :disabled="saving || invalid">
              <ion-icon slot="start" :icon="saveOutline" aria-hidden="true" />
              {{ saving ? 'Збереження…' : 'Зберегти зміни' }}
            </ion-button>
            <p v-if="submitted && invalid" class="error-note">Виправте позначені поля перед збереженням.</p>
          </form>
        </template>

        <ion-alert
          :is-open="confirmOpen"
          header="Зберегти запис?"
          :message="published ? 'Запис буде опубліковано в Strapi.' : 'Запис буде збережено як чернетку.'"
          :buttons="[
            { text: 'Скасувати', role: 'cancel', handler: () => (confirmOpen = false) },
            { text: 'Зберегти', handler: save },
          ]"
          @didDismiss="confirmOpen = false"
        />
        <ion-toast
          :is-open="toastOpen"
          :message="toastMessage"
          :duration="2500"
          :color="hasError ? 'danger' : 'success'"
          @didDismiss="onToastDismiss"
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
  IonInput,
  IonItem,
  IonLabel,
  IonPage,
  IonSelect,
  IonSelectOption,
  IonSpinner,
  IonText,
  IonTextarea,
  IonTitle,
  IonToast,
  IonToggle,
  IonToolbar,
} from '@ionic/vue';
import { moonOutline, saveOutline, sunnyOutline } from 'ionicons/icons';
import { computed, onMounted, reactive, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import { contentTypeById } from '../data/contentTypes';
import {
  blocksToText,
  createAdminEntry,
  errorMessage,
  getAdminEntry,
  isAuthenticated,
  isPublishedEntry,
  loadSettings,
  saveAdminEntry,
  textToBlocks,
} from '../services/strapi';
import { toggleTheme } from '../services/theme';

const route = useRoute();
const router = useRouter();
const collection = String(route.params.collection);
const documentId = String(route.params.documentId);
const activeType = contentTypeById(collection);
const settings = loadSettings();
const locale = settings.locale;
const theme = ref(settings.theme);
const isNew = documentId === 'new';

const form = reactive<Record<string, any>>({});
const touched = reactive<Record<string, boolean>>({});
const published = ref(true);
const wasPublished = ref(false);
const loading = ref(!isNew);
const saving = ref(false);
const submitted = ref(false);
const confirmOpen = ref(false);
const toastOpen = ref(false);
const toastMessage = ref('');
const hasError = ref(false);

const errors = computed<Record<string, string>>(() => {
  const result: Record<string, string> = {};
  if (!activeType) return result;
  for (const field of activeType.fields) {
    const value = form[field.key];
    if ((field.key === 'title' || field.key === 'term') && !String(value ?? '').trim()) {
      result[field.key] = 'Обов’язкове поле';
    }
    if (field.kind === 'number' && value !== '' && value !== undefined && value !== null) {
      const number = Number(value);
      if (Number.isNaN(number)) result[field.key] = 'Введіть число';
      else if (field.min !== undefined && number < field.min) result[field.key] = `Мінімум ${field.min}`;
      else if (field.max !== undefined && number > field.max) result[field.key] = `Максимум ${field.max}`;
    }
  }
  return result;
});
const invalid = computed(() => Object.keys(errors.value).length > 0);
const fields = computed(() => activeType?.fields ?? []);
const typeLabel = computed(() => activeType?.label ?? 'Невідомий тип');

function showError(key: string) {
  return Boolean(errors.value[key] && (touched[key] || submitted.value));
}

function setValue(key: string, value: unknown) {
  form[key] = value;
  touched[key] = true;
}

function onToastDismiss() {
  if (!hasError.value) router.push('/admin');
}

function payload(): Record<string, unknown> {
  const data: Record<string, unknown> = {};
  if (!activeType) return data;
  for (const field of activeType.fields) {
    const value = form[field.key];
    if (field.kind === 'number') data[field.key] = value === '' || value === undefined ? null : Number(value);
    else if (field.kind === 'chips') {
      data[field.key] = String(value ?? '')
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean);
    } else if (field.kind === 'blocks') data[field.key] = textToBlocks(String(value ?? ''));
    else if (field.kind === 'toggle') data[field.key] = Boolean(value);
    else data[field.key] = String(value ?? '');
  }
  return data;
}

function toggleColorTheme() {
  theme.value = toggleTheme();
}

async function save() {
  confirmOpen.value = false;
  submitted.value = true;
  if (!activeType || invalid.value) return;
  if (!isAuthenticated()) {
    router.replace(`/settings?redirect=${encodeURIComponent(route.fullPath)}`);
    return;
  }
  saving.value = true;
  try {
    hasError.value = false;
    if (isNew) {
      await createAdminEntry(activeType.uid, locale, payload(), published.value);
      toastMessage.value = 'Запис створено';
    } else {
      await saveAdminEntry(activeType.uid, documentId, locale, payload(), published.value, wasPublished.value);
      wasPublished.value = published.value;
      toastMessage.value = published.value ? 'Зміни збережено й опубліковано' : 'Зміни збережено як чернетку';
    }
    toastOpen.value = true;
  } catch (cause) {
    hasError.value = true;
    toastMessage.value = `Помилка: ${errorMessage(cause)}`;
    toastOpen.value = true;
  } finally {
    saving.value = false;
  }
}

onMounted(async () => {
  if (!activeType) {
    hasError.value = true;
    toastMessage.value = 'Невідомий тип контенту';
    toastOpen.value = true;
    return;
  }
  if (!isAuthenticated()) {
    router.replace(`/settings?redirect=${encodeURIComponent(route.fullPath)}`);
    return;
  }
  if (isNew) {
    published.value = true;
    loading.value = false;
    return;
  }
  try {
    const entry = await getAdminEntry(activeType.uid, documentId, locale);
    for (const field of activeType.fields) {
      const value = entry[field.key];
      if (field.kind === 'blocks') form[field.key] = blocksToText(value);
      else if (field.kind === 'chips') form[field.key] = Array.isArray(value) ? value.join(', ') : '';
      else if (field.kind === 'toggle') form[field.key] = Boolean(value);
      else form[field.key] = value ?? '';
    }
    wasPublished.value = isPublishedEntry(entry);
    published.value = wasPublished.value;
  } catch (cause) {
    hasError.value = true;
    toastMessage.value = `Помилка: ${errorMessage(cause)}`;
    toastOpen.value = true;
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
.intro {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-bottom: 1rem;
}

.type-pill,
.locale-pill {
  background: var(--app-surface-soft);
  color: var(--ion-color-primary);
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 750;
  padding: 4px 10px;
}

.locale-pill {
  background: var(--app-surface);
  border: 1px solid var(--app-border);
}

.doc-id {
  color: var(--app-muted);
  font-size: 0.72rem;
  word-break: break-all;
}

.field {
  margin-bottom: 0.85rem;
}

.field:last-child {
  margin-bottom: 0;
}

.field-error {
  display: block;
  font-size: 0.75rem;
  margin-bottom: 0.2rem;
}

.toggle-item {
  border: 1px solid var(--app-border);
  border-radius: 10px;
  padding-inline: 0.75rem;
}

.publish-card h2 {
  font-size: 0.95rem;
  margin: 0 0 0.15rem;
}

.publish-card p {
  color: var(--app-muted);
  font-size: 0.76rem;
  margin: 0;
}

.error-note {
  color: var(--ion-color-danger);
  font-size: 0.82rem;
  text-align: center;
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
</style>
