import { createFeature, createReducer, on } from '@ngrx/store';
import { TrialBalance, ProfitAndLoss, BalanceSheet } from './reports.model';
import { ReportsActions } from './reports.actions';

export interface ReportsState {
  trialBalance: TrialBalance | null;
  pnl: ProfitAndLoss | null;
  balanceSheet: BalanceSheet | null;
  loading: boolean;
  error: string | null;
}

const initialState: ReportsState = {
  trialBalance: null,
  pnl: null,
  balanceSheet: null,
  loading: false,
  error: null,
};

export const reportsFeature = createFeature({
  name: 'reports',
  reducer: createReducer(
    initialState,

    on(ReportsActions.loadTrialBalance, state => ({ ...state, loading: true, error: null })),
    on(ReportsActions.loadTrialBalanceSuccess, (state, { trialBalance }) => ({
      ...state, loading: false, trialBalance,
    })),
    on(ReportsActions.loadTrialBalanceFailure, (state, { error }) => ({
      ...state, loading: false, error,
    })),

    on(ReportsActions.loadProfitAndLoss, state => ({ ...state, loading: true, error: null })),
    on(ReportsActions.loadProfitAndLossSuccess, (state, { pnl }) => ({
      ...state, loading: false, pnl,
    })),
    on(ReportsActions.loadProfitAndLossFailure, (state, { error }) => ({
      ...state, loading: false, error,
    })),

    on(ReportsActions.loadBalanceSheet, state => ({ ...state, loading: true, error: null })),
    on(ReportsActions.loadBalanceSheetSuccess, (state, { balanceSheet }) => ({
      ...state, loading: false, balanceSheet,
    })),
    on(ReportsActions.loadBalanceSheetFailure, (state, { error }) => ({
      ...state, loading: false, error,
    })),
  ),
});

export const {
  selectReportsState,
  selectTrialBalance,
  selectPnl,
  selectBalanceSheet,
  selectLoading: selectReportsLoading,
  selectError: selectReportsError,
} = reportsFeature;
