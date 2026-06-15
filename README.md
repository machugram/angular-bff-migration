# Ledgerbook — Angular Migration Portfolio Project

> **context** — this repository demonstrates a full system-design-led migration from a legacy ASP.NET MVC + Razor (`.cshtml`) monolith to a modern Angular SPA backed by a Python FastAPI BFF.

---

## The Migration Story

| | Before (Ledgerbook) | After (Ledgerbook) |
|---|---|---|
| **Rendering** | Server-side Razor templates | Angular 17 SPA (standalone components) |
| **State** | ViewBag / TempData | NgRx 17 (store + effects + entity) |
| **API layer** | MVC Controllers serving HTML | Python FastAPI BFF serving JSON |
| **Data shape** | DB → ViewModel → Razor view | DB → Domain service → BFF → DTO → NgRx store → Component |
| **Navigation** | Full-page round-trips | Client-side routing (Angular Router) |
| **Deployment** | IIS monolith | Decoupled: static SPA + BFF container |

Pattern used: **Strangler Fig** — routes migrated one-by-one, legacy and modern coexisting during the transition window.

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                          Browser                                 │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │            Angular 17 SPA  (port 4200)                     │ │
│  │                                                            │ │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐ │ │
│  │  │Dashboard │  │Accounts  │  │Invoices  │  │Reports   │ │ │
│  │  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘ │ │
│  │       │             │             │               │        │ │
│  │  ┌────▼─────────────▼─────────────▼───────────────▼─────┐ │ │
│  │  │                 NgRx Store                            │ │ │
│  │  │  accounts | transactions | invoices | reports | dash  │ │ │
│  │  └────────────────────────┬──────────────────────────────┘ │ │
│  └───────────────────────────┼────────────────────────────────┘ │
└──────────────────────────────┼──────────────────────────────────┘
                               │ HTTP (REST / JSON)
                    ┌──────────▼────────────┐
                    │   Python FastAPI BFF   │  port 8000
                    │   (port 8000)          │
                    │                        │
                    │  ┌────────────────┐   │
                    │  │  Aggregation   │   │  Dashboard aggregates
                    │  │  /dashboard    │   │  accounts + txns + invoices
                    │  └────────────────┘   │
                    │                        │
                    │  Routers → Services    │
                    │       → Repositories   │
                    │       → JSON files     │
                    └────────────────────────┘
                         (simulates downstream
                          domain microservices)
```

---

## Repository Layout

```
angular-migration/
├── docs/                        # Architecture docs & ADRs
│   ├── architecture.md          # C4 diagrams & system context
│   ├── migration-playbook.md    # Strangler Fig step-by-step
│   └── adr/                     # Architecture Decision Records
│       ├── 001-angular-spa.md
│       ├── 002-bff-pattern.md
│       ├── 003-ngrx.md
│       └── 004-fastapi-bff.md
│
├── legacy/                      # "Before" reference (not runnable)
│   ├── Controllers/
│   └── Views/
│
├── bff/                         # Python FastAPI BFF
│   ├── app/
│   │   ├── main.py
│   │   ├── routers/
│   │   ├── services/
│   │   ├── repositories/
│   │   ├── models/
│   │   └── data/                # Mock JSON (simulates microservices)
│   └── requirements.txt
│
└── spa/                         # Angular 17 SPA
    └── src/app/
        ├── core/
        ├── shared/
        ├── store/               # NgRx — one feature per domain
        └── features/            # Lazy-loaded route features
```

---

## Running Locally

### BFF

```bash
cd bff
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
# OpenAPI docs: http://localhost:8000/docs
```

### SPA

```bash
cd spa
npm install
ng serve
# App: http://localhost:4200
```

---

## Domain

**Double-entry bookkeeping**: every transaction debits one account and credits another. The trial balance must always balance (total debits = total credits).

Domains modelled:
- **Chart of Accounts** — ASSET / LIABILITY / EQUITY / REVENUE / EXPENSE
- **Journal Entries** — double-entry transactions with debit/credit lines
- **Invoices** — Accounts Receivable (AR)
- **Bills** — Accounts Payable (AP)
- **Contacts** — customers and vendors
- **Reports** — Trial Balance, Profit & Loss, Balance Sheet

---

See [`docs/architecture.md`](docs/architecture.md) for C4 diagrams and [`docs/migration-playbook.md`](docs/migration-playbook.md) for the migration strategy.
