import { createRouter, createWebHistory } from '@ionic/vue-router';
import type { RouteRecordRaw } from 'vue-router';

import TabsPage from '../views/TabsPage.vue';
import { isAuthenticated } from '../services/strapi';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: TabsPage,
    children: [
      { path: '', redirect: '/site' },
      { path: 'site', name: 'site', component: () => import('../views/SiteHome.vue') },
      { path: 'site/breed/:slug', name: 'breed-detail', component: () => import('../views/BreedDetail.vue') },
      { path: 'site/article/:slug', name: 'article-detail', component: () => import('../views/ArticleDetail.vue') },
      { path: 'site/glossary/:slug', name: 'glossary-detail', component: () => import('../views/GlossaryDetail.vue') },
      {
        path: 'admin',
        name: 'admin',
        component: () => import('../views/AdminHome.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: 'admin/edit/:collection/:documentId',
        name: 'edit-entry',
        component: () => import('../views/EditEntry.vue'),
        meta: { requiresAuth: true },
      },
      { path: 'settings', name: 'settings', component: () => import('../views/SettingsPage.vue') },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

router.beforeEach((to) => {
  if (to.matched.some((record) => record.meta.requiresAuth) && !isAuthenticated()) {
    return { path: '/settings', query: { redirect: to.fullPath } };
  }
  return true;
});

export default router;
