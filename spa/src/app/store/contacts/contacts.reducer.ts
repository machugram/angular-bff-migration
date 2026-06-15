import { createFeature, createReducer, on } from '@ngrx/store';
import { createEntityAdapter, EntityState } from '@ngrx/entity';
import { Contact } from './contacts.model';
import { ContactsActions } from './contacts.actions';

export interface ContactsState extends EntityState<Contact> {
  loading: boolean;
  error: string | null;
}

const adapter = createEntityAdapter<Contact>();

const initialState: ContactsState = adapter.getInitialState({
  loading: false,
  error: null,
});

export const contactsFeature = createFeature({
  name: 'contacts',
  reducer: createReducer(
    initialState,

    on(ContactsActions.loadContacts, state => ({ ...state, loading: true, error: null })),
    on(ContactsActions.loadContactsSuccess, (state, { contacts }) =>
      adapter.setAll(contacts, { ...state, loading: false })
    ),
    on(ContactsActions.loadContactsFailure, (state, { error }) => ({
      ...state, loading: false, error,
    })),
  ),
});

export const { selectContactsState, selectLoading: selectContactsLoading } = contactsFeature;
export const { selectAll: selectAllContacts } = adapter.getSelectors();
