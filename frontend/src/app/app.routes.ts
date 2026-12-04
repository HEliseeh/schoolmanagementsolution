import { Routes } from '@angular/router';

import { NAV_LINKS } from './core/navigation/navigation';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'tableau-de-bord' },
  ...NAV_LINKS.map((link) => ({
    path: link.path,
    title: link.label,
    data: { code: link.code, title: link.label, screen: link.screen },
    loadComponent: () =>
      import('./features/placeholder/placeholder-page').then((c) => c.PlaceholderPage),
  })),
  { path: '**', redirectTo: 'tableau-de-bord' },
];
