import { Component, OnInit } from '@angular/core';
import { AsyncPipe, CurrencyPipe, DecimalPipe } from '@angular/common';
import { Store } from '@ngrx/store';
import { AccountsActions } from '../../store/accounts/accounts.actions';
import { TransactionsActions } from '../../store/transactions/transactions.actions';
import { InvoicesActions } from '../../store/invoices/invoices.actions';
import {
  selectTotalAssets,
  selectTotalLiabilities,
  selectNetIncome,
  selectAccountsLoading,
} from '../../store/accounts/accounts.selectors';
import { selectRecentTransactions } from '../../store/transactions/transactions.selectors';
import {
  selectOutstandingInvoices,
  selectOutstandingTotal,
  selectOverdueInvoices,
} from '../../store/invoices/invoices.selectors';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [AsyncPipe, CurrencyPipe, DecimalPipe, PageHeaderComponent, StatusBadgeComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent implements OnInit {
  totalAssets$       = this.store.select(selectTotalAssets);
  totalLiabilities$  = this.store.select(selectTotalLiabilities);
  netIncome$         = this.store.select(selectNetIncome);
  loading$           = this.store.select(selectAccountsLoading);
  recentTxns$        = this.store.select(selectRecentTransactions);
  outstandingCount$  = this.store.select(selectOutstandingInvoices).pipe();
  outstandingTotal$  = this.store.select(selectOutstandingTotal);
  overdueInvoices$   = this.store.select(selectOverdueInvoices);

  constructor(private store: Store) {}

  ngOnInit(): void {
    this.store.dispatch(AccountsActions.loadAccounts());
    this.store.dispatch(TransactionsActions.loadTransactions());
    this.store.dispatch(InvoicesActions.loadInvoices());
  }
}
