import { ApplicationConfig, isDevMode } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideRouterStore } from '@ngrx/router-store';
import { provideStoreDevtools } from '@ngrx/store-devtools';

import { routes } from './app.routes';
import { accountsFeature } from './store/accounts/accounts.reducer';
import { transactionsFeature } from './store/transactions/transactions.reducer';
import { invoicesFeature } from './store/invoices/invoices.reducer';
import { contactsFeature } from './store/contacts/contacts.reducer';
import { reportsFeature } from './store/reports/reports.reducer';
import { AccountsEffects } from './store/accounts/accounts.effects';
import { TransactionsEffects } from './store/transactions/transactions.effects';
import { InvoicesEffects } from './store/invoices/invoices.effects';
import { ContactsEffects } from './store/contacts/contacts.effects';
import { ReportsEffects } from './store/reports/reports.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(),

    provideStore({
      [accountsFeature.name]: accountsFeature.reducer,
      [transactionsFeature.name]: transactionsFeature.reducer,
      [invoicesFeature.name]: invoicesFeature.reducer,
      [contactsFeature.name]: contactsFeature.reducer,
      [reportsFeature.name]: reportsFeature.reducer,
    }),

    provideEffects(
      AccountsEffects,
      TransactionsEffects,
      InvoicesEffects,
      ContactsEffects,
      ReportsEffects,
    ),

    provideRouterStore(),

    provideStoreDevtools({
      maxAge: 25,
      logOnly: !isDevMode(),
      autoPause: true,
    }),
  ],
};
