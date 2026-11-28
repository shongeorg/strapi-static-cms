import { loadSettings, saveSettings, type Theme } from './strapi';

export function applyTheme(theme: Theme = loadSettings().theme): void {
  document.documentElement.classList.toggle('ion-palette-dark', theme === 'dark');
  document.documentElement.dataset.theme = theme;
}

export function toggleTheme(): Theme {
  const next: Theme = loadSettings().theme === 'dark' ? 'light' : 'dark';
  saveSettings({ ...loadSettings(), theme: next });
  applyTheme(next);
  return next;
}
