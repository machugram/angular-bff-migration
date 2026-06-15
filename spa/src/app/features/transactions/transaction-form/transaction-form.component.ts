import { Component, OnDestroy, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormArray, Validators } from '@angular/forms';
import { CurrencyPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { Actions, ofType } from '@ngrx/effects';
import { Subject, takeUntil } from 'rxjs';
import { TransactionsActions } from '../../../store/transactions/transactions.actions';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';

@Component({
  selector: 'app-transaction-form',
  standalone: true,
  imports: [ReactiveFormsModule, CurrencyPipe, RouterLink, PageHeaderComponent],
  templateUrl: './transaction-form.component.html',
  styleUrl: './transaction-form.component.scss',
})
export class TransactionFormComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  form = this.fb.group({
    date:        [new Date().toISOString().slice(0, 10), Validators.required],
    description: ['', Validators.required],
    reference:   ['', Validators.required],
    lines: this.fb.array([
      this.newLine(),
      this.newLine(),
    ]),
  });

  saving = false;
  error: string | null = null;

  constructor(
    private fb: FormBuilder,
    private store: Store,
    private actions$: Actions,
    private router: Router,
  ) {}

  get lines(): FormArray { return this.form.get('lines') as FormArray; }

  get totalDebit(): number {
    return this.lines.controls.reduce((s, c) => s + (+c.get('debit')?.value || 0), 0);
  }

  get totalCredit(): number {
    return this.lines.controls.reduce((s, c) => s + (+c.get('credit')?.value || 0), 0);
  }

  get isBalanced(): boolean {
    return Math.abs(this.totalDebit - this.totalCredit) < 0.001;
  }

  ngOnInit(): void {
    this.actions$
      .pipe(ofType(TransactionsActions.createTransactionSuccess), takeUntil(this.destroy$))
      .subscribe(() => this.router.navigate(['/transactions']));

    this.actions$
      .pipe(ofType(TransactionsActions.createTransactionFailure), takeUntil(this.destroy$))
      .subscribe(({ error }) => { this.error = error; this.saving = false; });
  }

  newLine() {
    return this.fb.group({
      accountCode: ['', Validators.required],
      description: [''],
      debit:       [0],
      credit:      [0],
    });
  }

  addLine(): void { this.lines.push(this.newLine()); }

  removeLine(i: number): void {
    if (this.lines.length > 2) this.lines.removeAt(i);
  }

  submit(): void {
    if (this.form.invalid || !this.isBalanced) {
      this.form.markAllAsTouched();
      if (!this.isBalanced) this.error = 'Transaction does not balance — debits must equal credits.';
      return;
    }
    this.saving = true;
    this.error = null;
    const v = this.form.value;
    this.store.dispatch(TransactionsActions.createTransaction({
      dto: {
        date:        v.date!,
        description: v.description!,
        reference:   v.reference!,
        lines: (v.lines ?? []).map((l: any) => ({
          accountCode: l.accountCode,
          description: l.description,
          debit:       +l.debit || 0,
          credit:      +l.credit || 0,
        })),
      },
    }));
  }

  ngOnDestroy(): void { this.destroy$.next(); this.destroy$.complete(); }
}
