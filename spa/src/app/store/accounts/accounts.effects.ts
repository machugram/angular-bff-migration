import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, switchMap } from 'rxjs/operators';
import { of } from 'rxjs';
import { AccountsActions } from './accounts.actions';
import { Account } from './accounts.model';
import { BffApiService } from '../../core/services/bff-api.service';

@Injectable()
export class AccountsEffects {
  loadAccounts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AccountsActions.loadAccounts),
      switchMap(() =>
        this.api.get<Account[]>('/accounts').pipe(
          map(accounts => AccountsActions.loadAccountsSuccess({ accounts })),
          catchError(err =>
            of(AccountsActions.loadAccountsFailure({ error: err.message ?? 'Load failed' }))
          )
        )
      )
    )
  );

  createAccount$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AccountsActions.createAccount),
      switchMap(({ dto }) =>
        this.api.post<Account>('/accounts', dto).pipe(
          map(account => AccountsActions.createAccountSuccess({ account })),
          catchError(err =>
            of(AccountsActions.createAccountFailure({ error: err.error?.detail ?? 'Create failed' }))
          )
        )
      )
    )
  );

  constructor(private actions$: Actions, private api: BffApiService) {}
}
