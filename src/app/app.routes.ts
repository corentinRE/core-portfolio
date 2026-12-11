import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dev/ui',
    pathMatch: 'full',
  },
  {
    path: 'dev/ui',
    title: 'CoRe UI — Playground',
    loadComponent: () =>
      import('./features/ui-showcase/ui-showcase')
        .then(m => m.UiShowcase),
  },
];