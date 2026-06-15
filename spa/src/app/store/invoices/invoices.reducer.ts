import { createFeature, createReducer, on } from '@ngrx/store';
import { createEntityAdapter, EntityState } from '@ngrx/entity';
import { Invoice } from './invoices.model';
import { InvoicesActions } from './invoices.actions';

export interface InvoicesState extends EntityState<Invoice> {
  loading: boolean;
  error: string | null;
  selectedId: string | null;
}

const adapter = createEntityAdapter<Invoice>();

const initialState: InvoicesState = adapter.getInitialState({
  loading: false,
  error: null,
  selectedId: null,
});

export const invoicesFeature = createFeature({
  name: 'invoices',
  reducer: createReducer(
    initialState,

    on(InvoicesActions.loadInvoices, state => ({ ...state, loading: true, error: null })),
    on(InvoicesActions.loadInvoicesSuccess, (state, { invoices }) =>
      adapter.setAll(invoices, { ...state, loading: false })
    ),
    on(InvoicesActions.loadInvoicesFailure, (state, { error }) => ({
      ...state, loading: false, error,
    })),

    on(InvoicesActions.createInvoiceSuccess, (state, { invoice }) =>
      adapter.addOne(invoice, state)
    ),
    on(InvoicesActions.createInvoiceFailure, (state, { error }) => ({ ...state, error })),

    on(InvoicesActions.selectInvoice, (state, { id }) => ({ ...state, selectedId: id })),
  ),
});

export const {
  selectInvoicesState,
  selectLoading: selectInvoicesLoading,
  selectError: selectInvoicesError,
} = invoicesFeature;

export const { selectAll: selectAllInvoices, selectEntities: selectInvoiceEntities } =
  adapter.getSelectors();
