<template>
  <ion-page>
    <ion-tabs>
      <ion-router-outlet />
      <ion-tab-bar slot="bottom">
        <ion-tab-button tab="site" href="/site">
          <ion-icon :icon="pawOutline" aria-hidden="true" />
          <ion-label>Сайт</ion-label>
        </ion-tab-button>
        <ion-tab-button tab="admin" href="/admin">
          <ion-icon :icon="createOutline" aria-hidden="true" />
          <ion-label>Редактор</ion-label>
        </ion-tab-button>
        <ion-tab-button tab="settings" href="/settings">
          <ion-icon :icon="personOutline" aria-hidden="true" />
          <ion-label>Вхід</ion-label>
        </ion-tab-button>
      </ion-tab-bar>
    </ion-tabs>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonIcon,
  IonPage,
  IonLabel,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
} from '@ionic/vue';
import { createOutline, pawOutline, personOutline } from 'ionicons/icons';
</script>
