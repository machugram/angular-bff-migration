import { Component, OnDestroy, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormArray, Validators } from '@angular/forms';
import { AsyncPipe, CurrencyPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { Actions, ofType } from '@ngrx/effects';
import { Subject, takeUntil } from 'rxjs';
import { InvoicesActions } from '../../../store/invoices/invoices.actions';
import { ContactsActions } from '../../../store/contacts/contacts.actions';
import { selectCustomers } from '../../../store/contacts/contacts.selectors';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';

@Component({
  selector: 'app-invoice-form',
  standalone: true,
  imports: [AsyncPipe, ReactiveFormsModule, CurrencyPipe, RouterLink, PageHeaderComponent],
  templateUrl: './invoice-form.component.html',
  styleUrl: './invoice-form.component.scss',
})
export class InvoiceFormComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  customers$ = this.store.select(selectCustomers);

  form = this.fb.group({
    contactId: ['', Validators.required],
    date:      [new Date().toISOString().slice(0, 10), Validators.required],
    dueDate:   ['', Validators.required],
    notes:     [''],
    lines: this.fb.array([this.newLine()]),
  });

  saving = false;
  error: string | null = null;
  readonly TAX_RATE = 0.23;

  constructor(
    private fb: FormBuilder,
    private store: Store,
    private actions$: Actions,
    private router: Router,
  ) {}

  get lines(): FormArray { return this.form.get('lines') as FormArray; }

  get subtotal(): number {
    return this.lines.controls.reduce(
      (s, c) => s + (+c.get('quantity')?.value || 0) * (+c.get('unitPrice')?.value || 0), 0
    );
  }
  get taxTotal(): number { return this.subtotal * this.TAX_RATE; }
  get grandTotal(): number { return this.subtotal + this.taxTotal; }

  ngOnInit(): void {
    this.store.dispatch(ContactsActions.loadContacts());

    this.actions$
      .pipe(ofType(InvoicesActions.createInvoiceSuccess), takeUntil(this.destroy$))
      .subscribe(() => this.router.navigate(['/invoices']));

    this.actions$
      .pipe(ofType(InvoicesActions.createInvoiceFailure), takeUntil(this.destroy$))
      .subscribe(({ error }) => { this.error = error; this.saving = false; });
  }

  newLine() {
    return this.fb.group({
      description: ['', Validators.required],
      quantity:    [1, [Validators.required, Validators.min(0.01)]],
      unitPrice:   [0, [Validators.required, Validators.min(0)]],
    });
  }

  addLine(): void { this.lines.push(this.newLine()); }
  removeLine(i: number): void { if (this.lines.length > 1) this.lines.removeAt(i); }

  lineTotal(i: number): number {
    const c = this.lines.at(i);
    return (+c.get('quantity')?.value || 0) * (+c.get('unitPrice')?.value || 0);
  }

  submit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.saving = true;
    this.error = null;
    const v = this.form.value;
    this.store.dispatch(InvoicesActions.createInvoice({
      dto: {
        contactId: v.contactId!,
        date:      v.date!,
        dueDate:   v.dueDate!,
        notes:     v.notes || '',
        lines: (v.lines ?? []).map((l: any) => ({
          description: l.description,
          quantity:    +l.quantity,
          unitPrice:   +l.unitPrice,
          taxRate:     this.TAX_RATE,
        })),
      },
    }));
  }

  ngOnDestroy(): void { this.destroy$.next(); this.destroy$.complete(); }
}
