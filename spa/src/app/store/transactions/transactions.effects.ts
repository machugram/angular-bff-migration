import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, switchMap } from 'rxjs/operators';
import { of } from 'rxjs';
import { TransactionsActions } from './transactions.actions';
import { Transaction } from './transactions.model';
import { BffApiService } from '../../core/services/bff-api.service';

@Injectable()
export class TransactionsEffects {
  loadTransactions$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TransactionsActions.loadTransactions),
      switchMap(() =>
        this.api.get<Transaction[]>('/transactions').pipe(
          map(transactions => TransactionsActions.loadTransactionsSuccess({ transactions })),
          catchError(err =>
            of(TransactionsActions.loadTransactionsFailure({ error: err.message ?? 'Load failed' }))
          )
        )
      )
    )
  );

  createTransaction$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TransactionsActions.createTransaction),
      switchMap(({ dto }) =>
        this.api.post<Transaction>('/transactions', dto).pipe(
          map(transaction => TransactionsActions.createTransactionSuccess({ transaction })),
          catchError(err =>
            of(TransactionsActions.createTransactionFailure({
              error: err.error?.detail ?? 'Create failed',
            }))
          )
        )
      )
    )
  );

  constructor(private actions$: Actions, private api: BffApiService) {}
}
