import { Routes } from '@angular/router';

export const ACCOUNTS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./accounts-list/accounts-list.component').then(m => m.AccountsListComponent),
  },
  {
    path: 'new',
    loadComponent: () =>
      import('./account-form/account-form.component').then(m => m.AccountFormComponent),
  },
];
