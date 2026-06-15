import { createSelector } from '@ngrx/store';
import { invoicesFeature, selectAllInvoices } from './invoices.reducer';

const selectState = invoicesFeature.selectInvoicesState;

export const selectAllInvoicesList = createSelector(selectState, selectAllInvoices);

export const selectOutstandingInvoices = createSelector(
  selectAllInvoicesList,
  invoices => invoices.filter(i => i.status === 'SENT' || i.status === 'OVERDUE')
);

export const selectOverdueInvoices = createSelector(
  selectAllInvoicesList,
  invoices => invoices.filter(i => i.status === 'OVERDUE')
);

export const selectOutstandingTotal = createSelector(
  selectOutstandingInvoices,
  invoices => invoices.reduce((s, i) => s + i.balanceDue, 0)
);

export const selectInvoicesLoading = invoicesFeature.selectLoading;
export const selectInvoicesError = invoicesFeature.selectError;
