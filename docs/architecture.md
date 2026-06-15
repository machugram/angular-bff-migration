# Architecture — Ledgerbook

## C4 Level 1 — System Context

```
                     ┌─────────────────┐
                     │   Accountant /   │
                     │   Bookkeeper    │
                     └────────┬────────┘
                              │  HTTPS
                     ┌────────▼────────┐
                     │   Ledgerbook    │
                     │   (this system) │
                     │                 │
                     │  Angular SPA    │
                     │  + FastAPI BFF  │
                     └────────┬────────┘
                              │
              ┌───────────────┼───────────────┐
              │               │               │
     ┌────────▼─────┐  ┌──────▼──────┐  ┌────▼───────┐
     │  Accounts    │  │ Transactions│  │  Invoicing │
     │  Service     │  │  Service    │  │  Service   │
     │  (mock JSON) │  │ (mock JSON) │  │ (mock JSON)│
     └──────────────┘  └─────────────┘  └────────────┘
```

*In production these would be separate microservices behind an internal network. The BFF aggregates them into UI-shaped payloads.*

---

## C4 Level 2 — Container Diagram

```
┌─────────────────────────────────────────────────────────┐
│  Browser                                                 │
│                                                          │
│  ┌───────────────────────────────────────────────────┐  │
│  │  Angular 17 SPA                    [TypeScript]   │  │
│  │                                                   │  │
│  │  • Standalone components (no NgModules)           │  │
│  │  • NgRx 17 feature stores                         │  │
│  │  • Lazy-loaded route features                     │  │
│  │  • Angular Router with route guards               │  │
│  │  • HTTP interceptors (loading / error)            │  │
│  └───────────────────┬───────────────────────────────┘  │
└──────────────────────┼──────────────────────────────────┘
                       │  REST/JSON  (port 8000)
           ┌───────────▼──────────────┐
           │  Python FastAPI BFF      │  [Python 3.13]
           │                          │
           │  Responsibilities:       │
           │  • CORS + auth (future)  │
           │  • UI-shaped DTOs        │
           │  • Request aggregation   │
           │  • Input validation      │
           │    (Pydantic)            │
           │                          │
           │  ┌──────────────────┐   │
           │  │ /api/dashboard   │   │ ← aggregates 3 sources
           │  │ /api/accounts    │   │
           │  │ /api/transactions│   │
           │  │ /api/invoices    │   │
           │  │ /api/contacts    │   │
           │  │ /api/reports     │   │
           │  └──────────────────┘   │
           └──────┬───────────┬───────┘
                  │           │
        ┌─────────▼──┐   ┌────▼────────┐
        │ accounts   │   │ transactions│   ... (mock JSON files,
        │ .json      │   │ .json       │        simulating separate
        └────────────┘   └─────────────┘        domain DBs)
```

---

## C4 Level 3 — Angular Component / Store Diagram

```
AppComponent (shell — nav sidebar)
│
├── [lazy] DashboardComponent
│     └── reads: DashboardStore selectors
│
├── [lazy] AccountsShellComponent
│     ├── AccountsListComponent   ──reads──► AccountsStore.selectAll
│     └── AccountFormComponent    ──writes─► AccountsActions.createAccount
│
├── [lazy] TransactionsShellComponent
│     ├── TransactionsListComponent
│     └── TransactionFormComponent
│
├── [lazy] InvoicesShellComponent
│     ├── InvoicesListComponent
│     └── InvoiceFormComponent
│
└── [lazy] ReportsShellComponent
      └── TrialBalanceComponent ──reads──► ReportsStore.selectTrialBalance


NgRx Store (root)
├── accounts feature  (EntityAdapter<Account>)
├── transactions feature  (EntityAdapter<Transaction>)
├── invoices feature  (EntityAdapter<Invoice>)
├── contacts feature  (EntityAdapter<Contact>)
├── reports feature   (plain state — derived data)
└── router feature    (@ngrx/router-store)
```

---

## BFF Internal Architecture

```
HTTP Request
    │
    ▼
Router  (FastAPI APIRouter — url + HTTP method binding)
    │
    ▼
Service  (business logic — aggregation, calculations, filtering)
    │
    ▼
Repository  (data access — reads/writes to JSON files)
    │
    ▼
JSON file  (mock "database" — one file per domain)
```

Each layer is a plain Python class. Services hold no HTTP/framework imports; Repositories hold no business logic. This mirrors the BFF → downstream-service boundary.

---

## Key Architectural Decisions

| Decision | Choice | Rationale |
|---|---|---|
| Migration pattern | Strangler Fig | Low-risk, incremental; old routes can stay live during cutover |
| Frontend framework | Angular 17 | Opinionated structure → maintainable by large teams |
| State management | NgRx 17 | Predictable, debuggable with DevTools; required by enterprise Angular teams |
| BFF language | Python FastAPI | Type-safe (Pydantic), auto OpenAPI docs, async-ready |
| Data contracts | Pydantic ↔ TypeScript interfaces | Single source of truth per DTO |

See `docs/adr/` for full decision records.
