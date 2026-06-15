import { Component, OnInit } from '@angular/core';
import { AsyncPipe, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { ReportsActions } from '../../../store/reports/reports.actions';
import {
  selectTrialBalance,
  selectReportsLoading,
  selectReportsError,
} from '../../../store/reports/reports.reducer';
import { TrialBalanceLine } from '../../../store/reports/reports.model';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';

@Component({
  selector: 'app-trial-balance',
  standalone: true,
  imports: [AsyncPipe, CurrencyPipe, RouterLink, PageHeaderComponent],
  templateUrl: './trial-balance.component.html',
  styleUrl: './trial-balance.component.scss',
})
export class TrialBalanceComponent implements OnInit {
  trialBalance$ = this.store.select(selectTrialBalance);
  loading$      = this.store.select(selectReportsLoading);
  error$        = this.store.select(selectReportsError);

  readonly accountTypes = ['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE'] as const;

  constructor(private store: Store) {}

  ngOnInit(): void {
    this.store.dispatch(ReportsActions.loadTrialBalance());
  }

  linesByType(lines: TrialBalanceLine[], type: string): TrialBalanceLine[] {
    return lines.filter(l => l.accountType === type);
  }

  refresh(): void {
    this.store.dispatch(ReportsActions.loadTrialBalance());
  }
}
