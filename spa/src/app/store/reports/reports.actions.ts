import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { TrialBalance, ProfitAndLoss, BalanceSheet } from './reports.model';

export const ReportsActions = createActionGroup({
  source: 'Reports',
  events: {
    'Load Trial Balance': emptyProps(),
    'Load Trial Balance Success': props<{ trialBalance: TrialBalance }>(),
    'Load Trial Balance Failure': props<{ error: string }>(),

    'Load Profit And Loss': props<{ periodStart: string; periodEnd: string }>(),
    'Load Profit And Loss Success': props<{ pnl: ProfitAndLoss }>(),
    'Load Profit And Loss Failure': props<{ error: string }>(),

    'Load Balance Sheet': emptyProps(),
    'Load Balance Sheet Success': props<{ balanceSheet: BalanceSheet }>(),
    'Load Balance Sheet Failure': props<{ error: string }>(),
  },
});
