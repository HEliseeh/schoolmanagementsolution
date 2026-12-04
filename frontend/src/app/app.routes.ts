import { Routes } from '@angular/router';

import { APP_MODULES } from './core/navigation/modules';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'tableau-de-bord' },
  ...APP_MODULES.map((m) => ({
    path: m.path,
    title: m.label,
    data: { code: m.code, title: m.label },
    loadComponent: () =>
      import('./features/placeholder/placeholder-page').then((c) => c.PlaceholderPage),
  })),
  { path: '**', redirectTo: 'tableau-de-bord' },
];
