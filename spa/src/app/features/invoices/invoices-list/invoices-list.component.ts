import { Component, OnInit } from '@angular/core';
import { AsyncPipe, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { InvoicesActions } from '../../../store/invoices/invoices.actions';
import {
  selectAllInvoicesList,
  selectInvoicesLoading,
  selectInvoicesError,
  selectOutstandingTotal,
  selectOverdueInvoices,
} from '../../../store/invoices/invoices.selectors';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-invoices-list',
  standalone: true,
  imports: [AsyncPipe, CurrencyPipe, RouterLink, PageHeaderComponent, StatusBadgeComponent],
  templateUrl: './invoices-list.component.html',
  styleUrl: './invoices-list.component.scss',
})
export class InvoicesListComponent implements OnInit {
  invoices$         = this.store.select(selectAllInvoicesList);
  loading$          = this.store.select(selectInvoicesLoading);
  error$            = this.store.select(selectInvoicesError);
  outstandingTotal$ = this.store.select(selectOutstandingTotal);
  overdueInvoices$  = this.store.select(selectOverdueInvoices);

  constructor(private store: Store) {}

  ngOnInit(): void {
    this.store.dispatch(InvoicesActions.loadInvoices());
  }
}
