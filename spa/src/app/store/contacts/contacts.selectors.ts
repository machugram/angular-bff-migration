import { createSelector } from '@ngrx/store';
import { contactsFeature, selectAllContacts } from './contacts.reducer';

const selectState = contactsFeature.selectContactsState;

export const selectAllContactsList = createSelector(selectState, selectAllContacts);

export const selectActiveContacts = createSelector(
  selectAllContactsList,
  contacts => contacts.filter(c => c.isActive)
);

export const selectCustomers = createSelector(
  selectActiveContacts,
  contacts => contacts.filter(c => c.type === 'CUSTOMER' || c.type === 'BOTH')
);

export const selectVendors = createSelector(
  selectActiveContacts,
  contacts => contacts.filter(c => c.type === 'VENDOR' || c.type === 'BOTH')
);
