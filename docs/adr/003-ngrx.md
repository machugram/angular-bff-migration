# ADR-003: NgRx for Angular State Management

**Status**: Accepted  
**Date**: 2024-01-12  
**Deciders**: Frontend Lead, Engineering Lead

---

## Context

The SPA needs to manage:
- Multiple async data collections (accounts, transactions, invoices) with loading/error states
- Derived data (trial balance computed from accounts, P&L aggregated from transactions)
- UI state (selected account, active filters, open modals)
- Cache invalidation (re-fetch after a create/update)

With plain Angular services and `BehaviorSubject`, this state proliferates across services with no single source of truth. Debugging becomes hard as the app grows.

## Decision

Use **NgRx 17** (Store + Effects + Entity + RouterStore + StoreDevtools).

## NgRx Patterns Used

### Feature stores via `createFeature`
```typescript
export const accountsFeature = createFeature({
  name: 'accounts',
  reducer: createReducer(initialState, ...),
});
// auto-generates: selectAccountsState, selectIds, selectEntities, etc.
```

### Grouped actions via `createActionGroup`
```typescript
export const AccountsActions = createActionGroup({
  source: 'Accounts',
  events: {
    'Load Accounts': emptyProps(),
    'Load Accounts Success': props<{ accounts: Account[] }>(),
    'Load Accounts Failure': props<{ error: string }>(),
    'Create Account': props<{ account: CreateAccountDto }>(),
    ...
  },
});
```

### Normalised collections via `EntityAdapter`
```typescript
const adapter = createEntityAdapter<Account>();
// provides: addMany, upsertOne, removeOne, selectAll, selectById, ...
```

### Typed selectors
```typescript
export const selectTotalAssets = createSelector(
  selectAll,
  accounts => accounts
    .filter(a => a.type === 'ASSET')
    .reduce((sum, a) => sum + a.balance, 0)
);
```

## Options Considered

| Option | Pros | Cons |
|---|---|---|
| NgRx (chosen) | Predictable, debuggable, well-documented, DevTools | Boilerplate (mitigated by `createActionGroup` / `createFeature`) |
| Angular Signals only | Built-in, no library | No DevTools, no serialisable action log, harder to test effects |
| Akita | Less boilerplate | Smaller community, less hiring pool |
| NGXS | Decorator-based, less boilerplate | Decorators are non-standard; harder to tree-shake |

## Rationale

For a **bookkeeping application**, correctness guarantees matter more than convenience. NgRx's explicit action log means every state change is traceable — critical when auditors ask "why did this balance change?". The Redux DevTools time-travel debugger is uniquely valuable here.

## Consequences

- Each feature has 5 files: `model`, `actions`, `reducer`, `effects`, `selectors`
- All HTTP calls live in Effects — components never call services directly
- `StoreDevtools` enabled in development, disabled in production build
- `RouterStore` provides current route as an Observable in the store — no `ActivatedRoute` injection in smart components
