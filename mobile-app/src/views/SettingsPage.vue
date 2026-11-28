<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Вхід і налаштування</ion-title>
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
        <section class="card intro">
          <p class="eyebrow">Dogpedia mobile</p>
          <h1>{{ authenticated ? 'Ви увійшли' : 'Вхід до редактора' }}</h1>
          <p class="muted">
            {{
              authenticated
                ? 'Сеанс Strapi активний на цьому пристрої.'
                : 'Використовуйте локальний обліковий запис адміністратора з users.md.'
            }}
          </p>
        </section>

        <section v-if="authenticated" class="card session-card">
          <ion-item lines="none" class="field-item">
            <div slot="start" class="avatar" aria-hidden="true">
              {{ (settings.userEmail || 'A').slice(0, 1).toUpperCase() }}
            </div>
            <ion-label class="ion-text-wrap">
              <h2>{{ settings.userEmail || 'Адміністратор' }}</h2>
              <p>Content Manager API · JWT-сеанс</p>
            </ion-label>
          </ion-item>
          <div class="session-actions">
            <ion-button expand="block" @click="router.push('/admin')">Відкрити редактор</ion-button>
            <ion-button expand="block" fill="outline" :disabled="checking" @click="checkSession">
              {{ checking ? 'Перевірка…' : 'Перевірити сеанс' }}
            </ion-button>
            <ion-button expand="block" fill="clear" color="danger" @click="signOut">Вийти</ion-button>
          </div>
        </section>

        <form v-else @submit.prevent="signIn">
          <section class="card">
            <h2>Облікові дані Strapi</h2>
            <ion-input
              label="Strapi URL"
              label-placement="stacked"
              fill="solid"
              type="url"
              autocomplete="url"
              :value="url"
              @ionInput="url = $event.detail.value || ''"
            />
            <ion-input
              class="field-gap"
              label="Email"
              label-placement="stacked"
              fill="solid"
              type="email"
              autocomplete="username"
              :value="email"
              @ionInput="email = $event.detail.value || ''"
            />
            <ion-input
              class="field-gap"
              label="Пароль"
              label-placement="stacked"
              fill="solid"
              type="password"
              autocomplete="current-password"
              :value="password"
              @ionInput="password = $event.detail.value || ''"
            />
          </section>

          <section class="card">
            <h2>Мова за замовчуванням</h2>
            <ion-segment :value="locale" @ionChange="setDefaultLocale">
              <ion-segment-button value="en"><ion-label>English</ion-label></ion-segment-button>
              <ion-segment-button value="uk"><ion-label>Українська</ion-label></ion-segment-button>
            </ion-segment>
          </section>

          <ion-button class="action-button" type="submit" expand="block" :disabled="checking">
            {{ checking ? 'Вхід…' : 'Увійти' }}
          </ion-button>
          <p class="hint">Локальні логін і пароль описані в <code>users.md</code>.</p>
        </form>

        <ion-alert
          :is-open="Boolean(alertMessage)"
          :header="alertHeader"
          :message="alertMessage || ''"
          :buttons="['Закрити']"
          @didDismiss="alertMessage = ''"
        />

        <p class="warning">
          <strong>Увага.</strong> Сеансовий JWT зберігається локально на пристрої. API-токен Content API більше не
          використовується й не потрапляє до бандлу. Для продакшену потрібен backend-проксі з захищеним ключем.
        </p>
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
  IonInput,
  IonItem,
  IonLabel,
  IonPage,
  IonSegment,
  IonSegmentButton,
  IonTitle,
  IonToolbar,
} from '@ionic/vue';
import { moonOutline, sunnyOutline } from 'ionicons/icons';
import { onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import {
  currentUser,
  errorMessage,
  isAuthenticated,
  loadSettings,
  login as loginToStrapi,
  logout as logoutFromStrapi,
  saveSettings,
  type Locale,
  type Settings,
} from '../services/strapi';
import { toggleTheme } from '../services/theme';

const route = useRoute();
const router = useRouter();
const settings = ref<Settings>(loadSettings());
const theme = ref(settings.value.theme);
const authenticated = ref(isAuthenticated());
const url = ref(settings.value.url);
const email = ref(settings.value.userEmail || 'admin@admin.com');
const password = ref('');
const locale = ref<Locale>(settings.value.locale);
const checking = ref(false);
const alertMessage = ref('');
const alertHeader = ref('');

onMounted(() => {
  settings.value = loadSettings();
  theme.value = settings.value.theme;
  authenticated.value = isAuthenticated();
  url.value = settings.value.url;
  email.value = settings.value.userEmail || 'admin@admin.com';
  locale.value = settings.value.locale;
});

function toggleColorTheme() {
  theme.value = toggleTheme();
}

function setDefaultLocale(event: CustomEvent) {
  const value = event.detail.value as Locale | undefined;
  if (value) locale.value = value;
}

function showAlert(header: string, message: string) {
  alertHeader.value = header;
  alertMessage.value = message;
}

async function signIn() {
  if (!email.value.trim() || !password.value) {
    showAlert('Неповні дані', 'Введіть email і пароль адміністратора Strapi.');
    return;
  }
  checking.value = true;
  try {
    saveSettings({ ...loadSettings(), url: url.value.trim(), locale: locale.value });
    await loginToStrapi(email.value, password.value);
    settings.value = loadSettings();
    authenticated.value = true;
    password.value = '';
    const redirect = String(route.query.redirect || '/admin');
    router.replace(redirect.startsWith('/') && redirect !== '/settings' ? redirect : '/admin');
  } catch (cause) {
    showAlert('Не вдалося увійти', errorMessage(cause));
  } finally {
    checking.value = false;
  }
}

async function checkSession() {
  checking.value = true;
  try {
    const user = await currentUser();
    showAlert('Сеанс активний', `Strapi підтвердив обліковий запис ${user}.`);
    settings.value = loadSettings();
  } catch (cause) {
    showAlert('Сеанс не дійсний', errorMessage(cause));
  } finally {
    checking.value = false;
  }
}

function signOut() {
  logoutFromStrapi();
  settings.value = loadSettings();
  authenticated.value = false;
  router.replace('/settings');
}
</script>

<style scoped>
.intro h1 {
  font-size: 1.4rem;
  line-height: 1.15;
  letter-spacing: -0.03em;
  margin: 0 0 0.4rem;
}

.intro p:not(.eyebrow) {
  font-size: 0.9rem;
  margin-bottom: 0;
}

.session-card {
  margin-bottom: 1rem;
}

.session-card h2 {
  font-size: 0.95rem;
  margin: 0 0 0.15rem;
}

.session-card p {
  color: var(--app-muted);
  font-size: 0.76rem;
  margin: 0;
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

.session-actions {
  display: grid;
  gap: 0.35rem;
  margin-top: 0.8rem;
}

.field-gap {
  margin-top: 0.6rem;
}

.hint {
  color: var(--app-muted);
  font-size: 0.8rem;
  margin: 0.8rem 0 0;
  text-align: center;
}

.hint code {
  color: var(--ion-color-primary);
}

.warning {
  background: var(--app-warn-soft);
  border-radius: var(--app-radius);
  color: var(--app-warn);
  font-size: 0.8rem;
  line-height: 1.55;
  margin-top: 1rem;
  padding: 0.9rem 1rem;
}
</style>
