import { Component, OnInit } from '@angular/core';
import { AsyncPipe, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { TransactionsActions } from '../../../store/transactions/transactions.actions';
import {
  selectAllTransactionsList,
  selectTransactionsLoading,
  selectTransactionsError,
} from '../../../store/transactions/transactions.selectors';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-transactions-list',
  standalone: true,
  imports: [AsyncPipe, CurrencyPipe, RouterLink, PageHeaderComponent, StatusBadgeComponent],
  templateUrl: './transactions-list.component.html',
  styleUrl: './transactions-list.component.scss',
})
export class TransactionsListComponent implements OnInit {
  transactions$ = this.store.select(selectAllTransactionsList);
  loading$      = this.store.select(selectTransactionsLoading);
  error$        = this.store.select(selectTransactionsError);

  expandedId: string | null = null;

  constructor(private store: Store) {}

  ngOnInit(): void {
    this.store.dispatch(TransactionsActions.loadTransactions());
  }

  toggle(id: string): void {
    this.expandedId = this.expandedId === id ? null : id;
  }
}
