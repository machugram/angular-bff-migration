import { Routes } from '@angular/router';

export const TRANSACTIONS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./transactions-list/transactions-list.component').then(m => m.TransactionsListComponent),
  },
  {
    path: 'new',
    loadComponent: () =>
      import('./transaction-form/transaction-form.component').then(m => m.TransactionFormComponent),
  },
];
