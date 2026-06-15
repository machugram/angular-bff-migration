import { Component, OnInit } from '@angular/core';
import { AsyncPipe, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { AccountsActions } from '../../../store/accounts/accounts.actions';
import {
  selectAllAccounts,
  selectAccountsLoading,
  selectAccountsError,
  selectTotalAssets,
  selectTotalLiabilities,
  selectNetIncome,
} from '../../../store/accounts/accounts.selectors';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { Account } from '../../../store/accounts/accounts.model';

@Component({
  selector: 'app-accounts-list',
  standalone: true,
  imports: [AsyncPipe, CurrencyPipe, RouterLink, PageHeaderComponent],
  templateUrl: './accounts-list.component.html',
  styleUrl: './accounts-list.component.scss',
})
export class AccountsListComponent implements OnInit {
  accounts$      = this.store.select(selectAllAccounts);
  loading$       = this.store.select(selectAccountsLoading);
  error$         = this.store.select(selectAccountsError);
  totalAssets$   = this.store.select(selectTotalAssets);
  totalLiabs$    = this.store.select(selectTotalLiabilities);
  netIncome$     = this.store.select(selectNetIncome);

  readonly accountTypes = ['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE'] as const;

  constructor(private store: Store) {}

  ngOnInit(): void {
    this.store.dispatch(AccountsActions.loadAccounts());
  }

  filterByType(accounts: Account[], type: string): Account[] {
    return accounts.filter(a => a.type === type);
  }

  typeTotal(accounts: Account[], type: string): number {
    return accounts.filter(a => a.type === type).reduce((s, a) => s + a.balance, 0);
  }
}
