import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Transaction, CreateTransactionDto } from './transactions.model';

export const TransactionsActions = createActionGroup({
  source: 'Transactions',
  events: {
    'Load Transactions': emptyProps(),
    'Load Transactions Success': props<{ transactions: Transaction[] }>(),
    'Load Transactions Failure': props<{ error: string }>(),

    'Create Transaction': props<{ dto: CreateTransactionDto }>(),
    'Create Transaction Success': props<{ transaction: Transaction }>(),
    'Create Transaction Failure': props<{ error: string }>(),

    'Select Transaction': props<{ id: string | null }>(),
  },
});
