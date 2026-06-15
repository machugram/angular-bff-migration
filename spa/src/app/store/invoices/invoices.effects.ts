import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, switchMap } from 'rxjs/operators';
import { of } from 'rxjs';
import { InvoicesActions } from './invoices.actions';
import { Invoice } from './invoices.model';
import { BffApiService } from '../../core/services/bff-api.service';

@Injectable()
export class InvoicesEffects {
  loadInvoices$ = createEffect(() =>
    this.actions$.pipe(
      ofType(InvoicesActions.loadInvoices),
      switchMap(() =>
        this.api.get<Invoice[]>('/invoices').pipe(
          map(invoices => InvoicesActions.loadInvoicesSuccess({ invoices })),
          catchError(err =>
            of(InvoicesActions.loadInvoicesFailure({ error: err.message ?? 'Load failed' }))
          )
        )
      )
    )
  );

  createInvoice$ = createEffect(() =>
    this.actions$.pipe(
      ofType(InvoicesActions.createInvoice),
      switchMap(({ dto }) =>
        this.api.post<Invoice>('/invoices', dto).pipe(
          map(invoice => InvoicesActions.createInvoiceSuccess({ invoice })),
          catchError(err =>
            of(InvoicesActions.createInvoiceFailure({
              error: err.error?.detail ?? 'Create failed',
            }))
          )
        )
      )
    )
  );

  constructor(private actions$: Actions, private api: BffApiService) {}
}
