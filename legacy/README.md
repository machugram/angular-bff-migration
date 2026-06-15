# Legacy Reference — LedgerBook (ASP.NET MVC + Razor)

These files are **reference only** — they are not runnable. They represent the "before" state of the application prior to the Angular migration.

They are preserved here to:
1. Document what the migration replaced
2. Show the before/after data contract mapping
3. Help team members who are unfamiliar with Razor understand what the new code replaced

---

## What These Files Show

| File | Purpose |
|---|---|
| `Controllers/AccountsController.cs` | Server-side controller — fetches accounts from DB, returns ViewResult |
| `Controllers/DashboardController.cs` | Dashboard controller — aggregates multiple DB queries |
| `Views/Dashboard/Index.cshtml` | Razor view for dashboard — server-rendered HTML with ViewBag data |
| `Views/Accounts/Index.cshtml` | Accounts list page — table rendered server-side |
| `Views/Transactions/Index.cshtml` | Transactions list — demonstrates `@foreach` Razor pattern |

---

## Key Migration Observations

### Before: Controller owns data + view
```
GET /Accounts/Index
→ AccountsController.Index()
  → _repository.GetAll()     ← DB query in controller
  → ViewBag.Accounts = list   ← data passed via ViewBag
  → return View()             ← renders Index.cshtml
```

### After: BFF owns data; Angular owns view
```
GET /api/accounts
→ AccountsRouter
  → AccountsService.get_all()
  → AccountsRepository.find_all()
  → returns AccountDto[]

Angular: dispatch(AccountsActions.loadAccounts())
→ Effect: GET /api/accounts
→ dispatch(AccountsActions.loadAccountsSuccess({ accounts }))
→ Reducer: updates EntityAdapter
→ Selector: selectAll → AccountsListComponent renders
```
