import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, switchMap } from 'rxjs/operators';
import { of } from 'rxjs';
import { ReportsActions } from './reports.actions';
import { TrialBalance, ProfitAndLoss, BalanceSheet } from './reports.model';
import { BffApiService } from '../../core/services/bff-api.service';

@Injectable()
export class ReportsEffects {
  loadTrialBalance$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ReportsActions.loadTrialBalance),
      switchMap(() =>
        this.api.get<TrialBalance>('/reports/trial-balance').pipe(
          map(trialBalance => ReportsActions.loadTrialBalanceSuccess({ trialBalance })),
          catchError(err =>
            of(ReportsActions.loadTrialBalanceFailure({ error: err.message ?? 'Load failed' }))
          )
        )
      )
    )
  );

  loadPnl$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ReportsActions.loadProfitAndLoss),
      switchMap(({ periodStart, periodEnd }) =>
        this.api
          .get<ProfitAndLoss>(`/reports/profit-loss?period_start=${periodStart}&period_end=${periodEnd}`)
          .pipe(
            map(pnl => ReportsActions.loadProfitAndLossSuccess({ pnl })),
            catchError(err =>
              of(ReportsActions.loadProfitAndLossFailure({ error: err.message ?? 'Load failed' }))
            )
          )
      )
    )
  );

  loadBalanceSheet$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ReportsActions.loadBalanceSheet),
      switchMap(() =>
        this.api.get<BalanceSheet>('/reports/balance-sheet').pipe(
          map(balanceSheet => ReportsActions.loadBalanceSheetSuccess({ balanceSheet })),
          catchError(err =>
            of(ReportsActions.loadBalanceSheetFailure({ error: err.message ?? 'Load failed' }))
          )
        )
      )
    )
  );

  constructor(private actions$: Actions, private api: BffApiService) {}
}
