import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'CoRe. | Remy Corentin — Développeur Full Stack',
    loadComponent: () =>
      import('./features/home/home')
        .then(m => m.Home),
  },
  {
    path: 'dev/ui',
    title: 'CoRe UI — Playground',
    loadComponent: () =>
      import('./features/ui-showcase/ui-showcase')
        .then(m => m.UiShowcase),
  },
];