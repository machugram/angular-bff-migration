import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, switchMap } from 'rxjs/operators';
import { of } from 'rxjs';
import { ContactsActions } from './contacts.actions';
import { Contact } from './contacts.model';
import { BffApiService } from '../../core/services/bff-api.service';

@Injectable()
export class ContactsEffects {
  loadContacts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ContactsActions.loadContacts),
      switchMap(() =>
        this.api.get<Contact[]>('/contacts').pipe(
          map(contacts => ContactsActions.loadContactsSuccess({ contacts })),
          catchError(err =>
            of(ContactsActions.loadContactsFailure({ error: err.message ?? 'Load failed' }))
          )
        )
      )
    )
  );

  constructor(private actions$: Actions, private api: BffApiService) {}
}
