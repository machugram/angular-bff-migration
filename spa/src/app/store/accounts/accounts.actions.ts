import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Account, CreateAccountDto } from './accounts.model';

export const AccountsActions = createActionGroup({
  source: 'Accounts',
  events: {
    'Load Accounts': emptyProps(),
    'Load Accounts Success': props<{ accounts: Account[] }>(),
    'Load Accounts Failure': props<{ error: string }>(),

    'Create Account': props<{ dto: CreateAccountDto }>(),
    'Create Account Success': props<{ account: Account }>(),
    'Create Account Failure': props<{ error: string }>(),

    'Select Account': props<{ id: string | null }>(),
  },
});
