import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { Actions, ofType } from '@ngrx/effects';
import { takeUntil, Subject } from 'rxjs';
import { AccountsActions } from '../../../store/accounts/accounts.actions';
import { AccountType, NormalBalance } from '../../../store/accounts/accounts.model';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';

@Component({
  selector: 'app-account-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, PageHeaderComponent],
  templateUrl: './account-form.component.html',
  styleUrl: './account-form.component.scss',
})
export class AccountFormComponent implements OnInit {
  private destroy$ = new Subject<void>();

  form = this.fb.group({
    code:          ['', [Validators.required, Validators.maxLength(10)]],
    name:          ['', [Validators.required, Validators.maxLength(100)]],
    type:          ['ASSET' as AccountType, Validators.required],
    normalBalance: ['DEBIT' as NormalBalance, Validators.required],
    parentCode:    [''],
    description:   [''],
  });

  readonly accountTypes: AccountType[] = ['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE'];
  readonly normalBalances: NormalBalance[] = ['DEBIT', 'CREDIT'];

  saving = false;
  error: string | null = null;

  constructor(
    private fb: FormBuilder,
    private store: Store,
    private actions$: Actions,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.actions$
      .pipe(ofType(AccountsActions.createAccountSuccess), takeUntil(this.destroy$))
      .subscribe(() => this.router.navigate(['/accounts']));

    this.actions$
      .pipe(ofType(AccountsActions.createAccountFailure), takeUntil(this.destroy$))
      .subscribe(({ error }) => { this.error = error; this.saving = false; });
  }

  onTypeChange(): void {
    const type = this.form.value.type as AccountType;
    const defaultBalance: Record<AccountType, NormalBalance> = {
      ASSET:     'DEBIT',
      EXPENSE:   'DEBIT',
      LIABILITY: 'CREDIT',
      EQUITY:    'CREDIT',
      REVENUE:   'CREDIT',
    };
    this.form.patchValue({ normalBalance: defaultBalance[type] });
  }

  submit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.saving = true;
    this.error = null;
    const v = this.form.value;
    this.store.dispatch(AccountsActions.createAccount({
      dto: {
        code:          v.code!,
        name:          v.name!,
        type:          v.type as AccountType,
        normalBalance: v.normalBalance as NormalBalance,
        parentCode:    v.parentCode || null,
        description:   v.description || '',
      },
    }));
  }

  ngOnDestroy(): void { this.destroy$.next(); this.destroy$.complete(); }
}
