import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Invoice, CreateInvoiceDto } from './invoices.model';

export const InvoicesActions = createActionGroup({
  source: 'Invoices',
  events: {
    'Load Invoices': emptyProps(),
    'Load Invoices Success': props<{ invoices: Invoice[] }>(),
    'Load Invoices Failure': props<{ error: string }>(),

    'Create Invoice': props<{ dto: CreateInvoiceDto }>(),
    'Create Invoice Success': props<{ invoice: Invoice }>(),
    'Create Invoice Failure': props<{ error: string }>(),

    'Select Invoice': props<{ id: string | null }>(),
  },
});
