<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Редактор контенту</ion-title>
        <ion-buttons slot="end">
          <ion-button aria-label="Перемкнути тему" fill="clear" @click="toggleColorTheme">
            <ion-icon
              slot="icon-only"
              :icon="theme === 'dark' ? sunnyOutline : moonOutline"
              aria-hidden="true"
            />
          </ion-button>
          <ion-button aria-label="Вхід і налаштування" fill="clear" @click="router.push('/settings')">
            <ion-icon slot="icon-only" :icon="settingsOutline" aria-hidden="true" />
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <div class="page">
        <ion-alert
          v-if="!authenticated"
          :is-open="true"
          header="Потрібен вхід"
          message="Увійдіть за логіном і паролем адміністратора Strapi, щоб редагувати контент."
          :buttons="[
            { text: 'Скасувати' },
            { text: 'Увійти', handler: () => router.push('/settings?redirect=/admin') },
          ]"
        />

        <template v-else>
          <section class="card intro">
            <p class="eyebrow">Strapi CMS</p>
            <h1>Редагуйте контент зручно</h1>
            <p class="muted">
              Виберіть тип, знайдіть запис і збережіть зміни — усе одразу потрапить у Strapi.
              <span v-if="userEmail">Увійшов: {{ userEmail }}</span>
            </p>
          </section>

          <section class="card">
            <ion-select
              aria-label="Тип контенту"
              label="Тип контенту"
              label-placement="stacked"
              fill="solid"
              :value="typeId"
              :interface-options="{ header: 'Тип контенту' }"
              @ionChange="setType"
            >
              <ion-select-option v-for="type in CONTENT_TYPES" :key="type.id" :value="type.id">
                {{ type.label }}
              </ion-select-option>
            </ion-select>

            <div class="control-group">
              <span class="control-label">Мова</span>
              <ion-segment :value="locale" @ionChange="setLocale">
                <ion-segment-button value="en"><ion-label>EN</ion-label></ion-segment-button>
                <ion-segment-button value="uk"><ion-label>UK</ion-label></ion-segment-button>
              </ion-segment>
            </div>

            <div class="control-group">
              <span class="control-label">Стан</span>
              <ion-segment :value="status" @ionChange="setStatus">
                <ion-segment-button value="published"><ion-label>Опубліковані</ion-label></ion-segment-button>
                <ion-segment-button value="draft"><ion-label>Чернетки</ion-label></ion-segment-button>
              </ion-segment>
            </div>
          </section>

          <ion-searchbar
            class="searchbar"
            :value="query"
            placeholder="Знайти запис"
            @ionInput="query = $event.detail.value || ''"
          />

          <div class="section-heading">
            <h2>{{ activeType.label }}</h2>
            <span class="count-pill">{{ filtered.length }} записів</span>
          </div>

          <div v-if="loading" class="state"><ion-spinner name="dots" color="primary" /></div>
          <ion-alert
            v-else-if="error"
            :is-open="true"
            header="Помилка Strapi"
            :message="error"
            :buttons="['Закрити']"
            @didDismiss="error = ''"
          />
          <template v-else>
            <ion-list v-if="filtered.length" inset>
              <ion-item
                v-for="entry in filtered"
                :key="entry.documentId"
                button
                detail
                @click="navigateToEditor($event, entry.documentId)"
              >
                <div slot="start" class="avatar" aria-hidden="true">
                  {{ String(entry[activeType.titleField] || '?').slice(0, 1) }}
                </div>
                <ion-label class="ion-text-wrap">
                  <h3>{{ entry[activeType.titleField] || 'Без назви' }}</h3>
                  <p>{{ entry.slug || entry.documentId }}</p>
                </ion-label>
                <ion-badge slot="end" :class="{ 'status-draft': entry.status === 'draft' }">
                  {{ entry.status === 'draft' ? 'Draft' : entry.status === 'modified' ? 'Зміни' : 'Live' }}
                </ion-badge>
              </ion-item>
            </ion-list>
            <div v-else class="card empty-state">
              <strong>Записів не знайдено</strong>
              <span>Спробуйте інший тип, мову або запит.</span>
            </div>

            <ion-button class="action-button" expand="block" @click="router.push(`/admin/edit/${typeId}/new`)">
              <ion-icon slot="start" :icon="addOutline" aria-hidden="true" />
              Створити запис
            </ion-button>
          </template>
        </template>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonAlert,
  IonBadge,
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
import { addOutline, moonOutline, settingsOutline, sunnyOutline } from 'ionicons/icons';
import { computed, onMounted, ref, watch } from 'vue';
import { useRouter } from 'vue-router';

import { CONTENT_TYPES, contentTypeById } from '../data/contentTypes';
import {
  errorMessage,
  isAuthenticated,
  listAdminEntries,
  loadSettings,
  saveSettings,
  type Locale,
} from '../services/strapi';
import { toggleTheme } from '../services/theme';

const router = useRouter();
const settings = loadSettings();
const theme = ref(settings.theme);
const authenticated = ref(isAuthenticated());
const userEmail = ref(settings.userEmail);
const locale = ref<Locale>(settings.locale);
const typeId = ref('dog-breeds');
const status = ref<'published' | 'draft'>('published');
const query = ref('');
const loading = ref(false);
const error = ref('');
const entries = ref<any[]>([]);

const activeType = computed(() => contentTypeById(typeId.value) || CONTENT_TYPES[0]);
const filtered = computed(() =>
  entries.value.filter((entry) =>
    !query.value.trim() ||
    String(entry[activeType.value.titleField] || '').toLocaleLowerCase().includes(query.value.trim().toLocaleLowerCase()),
  ),
);

async function load() {
  if (!isAuthenticated()) {
    authenticated.value = false;
    return;
  }
  loading.value = true;
  error.value = '';
  try {
    entries.value = await listAdminEntries(activeType.value.uid, locale.value, status.value);
    userEmail.value = loadSettings().userEmail;
  } catch (cause) {
    error.value = errorMessage(cause);
  } finally {
    loading.value = false;
  }
}

function toggleColorTheme() {
  theme.value = toggleTheme();
}

function navigateToEditor(event: MouseEvent, id: string) {
  (event.currentTarget as HTMLElement | null)?.blur();
  router.push(`/admin/edit/${typeId.value}/${id}`);
}

function setType(event: CustomEvent) {
  const value = String(event.detail.value || '');
  if (value) typeId.value = value;
}

function setStatus(event: CustomEvent) {
  const value = event.detail.value as 'published' | 'draft' | undefined;
  if (value) status.value = value;
}

function setLocale(event: CustomEvent) {
  const value = event.detail.value as Locale | undefined;
  if (value && value !== locale.value) {
    locale.value = value;
    saveSettings({ ...loadSettings(), locale: value });
  }
}

watch([locale, typeId, status], load);
onMounted(load);
</script>

<style scoped>
.intro h1 {
  font-size: 1.45rem;
  line-height: 1.15;
  letter-spacing: -0.03em;
  margin: 0 0 0.4rem;
}

.intro p:not(.eyebrow) {
  font-size: 0.9rem;
  margin-bottom: 0;
}

.intro span {
  display: block;
  margin-top: 0.3rem;
}

.control-group {
  margin-top: 0.9rem;
}

.control-label {
  color: var(--app-muted);
  display: block;
  font-size: 0.78rem;
  font-weight: 650;
  margin-bottom: 0.35rem;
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
  font-size: 0.94rem;
  font-weight: 700;
  margin: 0 0 2px;
}

ion-item p {
  color: var(--app-muted);
  font-size: 0.78rem;
  margin: 0;
}
</style>
