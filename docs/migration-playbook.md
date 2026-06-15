# Migration Playbook — LedgerBook → Ledgerbook

## Pattern: Strangler Fig

Named after the strangler fig tree that grows around an existing tree, eventually replacing it. The legacy system stays live and operational while the new system is incrementally built around it — routes are migrated one at a time until the legacy system can be decommissioned.

```
Phase 1: Coexistence
───────────────────
Browser → Reverse Proxy (nginx / App Gateway)
                │
    ┌───────────┴───────────┐
    │                       │
[/legacy/*]           [/app/*]
    │                       │
Legacy IIS              Angular SPA
(CSHTML routes)         (new routes)
```

---

## Migration Phases

### Phase 0 — Foundation (DONE in this repo)
- [x] Set up Angular 17 SPA project structure
- [x] Define NgRx store architecture (one feature per domain)
- [x] Scaffold Python FastAPI BFF with Pydantic DTOs
- [x] Map legacy C# ViewModels → TypeScript interfaces (via ADR-001)
- [x] Establish mock JSON data representing the "downstream data layer"
- [x] Write Architecture Decision Records

### Phase 1 — Dashboard & Read-Only Views
Migrate highest-traffic, read-only routes first. Low risk — no mutations.

| Legacy Route | New Route | Status |
|---|---|---|
| `GET /Dashboard/Index` | `GET /` (Angular) | ✅ Migrated |
| `GET /Accounts/Index` | `/accounts` | ✅ Migrated |
| `GET /Transactions/Index` | `/transactions` | ✅ Migrated |
| `GET /Invoices/Index` | `/invoices` | ✅ Migrated |
| `GET /Reports/TrialBalance` | `/reports/trial-balance` | ✅ Migrated |

### Phase 2 — Mutations
Migrate create/edit/delete flows. These need form validation parity with legacy.

| Legacy Route | New Route | Status |
|---|---|---|
| `POST /Accounts/Create` | NgRx Effect → `POST /api/accounts` | ✅ Migrated |
| `POST /Transactions/Create` | NgRx Effect → `POST /api/transactions` | ✅ Migrated |
| `POST /Invoices/Create` | NgRx Effect → `POST /api/invoices` | ✅ Migrated |

### Phase 3 — Decommission
Once Phase 2 traffic is stable (measured via analytics):
- Remove legacy IIS routes from proxy config
- Archive `.cshtml` views in `legacy/` folder (already done)
- Decommission .NET application server

---

## Data Contract Migration

### Legacy: C# ViewModel
```csharp
public class AccountViewModel
{
    public string Id { get; set; }
    public string Code { get; set; }
    public string Name { get; set; }
    public AccountType Type { get; set; }    // enum
    public decimal Balance { get; set; }
    public bool IsActive { get; set; }
}
```

### New: Pydantic DTO (BFF) → TypeScript Interface (SPA)

```python
# bff/app/models/account.py
class AccountDto(BaseModel):
    id: str
    code: str
    name: str
    type: AccountType        # Literal["ASSET","LIABILITY","EQUITY","REVENUE","EXPENSE"]
    normal_balance: NormalBalance  # Literal["DEBIT","CREDIT"]
    balance: Decimal
    is_active: bool
```

```typescript
// spa/src/app/store/accounts/accounts.model.ts
export interface Account {
  id: string;
  code: string;
  name: string;
  type: 'ASSET' | 'LIABILITY' | 'EQUITY' | 'REVENUE' | 'EXPENSE';
  normalBalance: 'DEBIT' | 'CREDIT';
  balance: number;
  isActive: boolean;
}
```

The BFF is the authoritative source for field shapes — TypeScript interfaces are hand-matched to the Pydantic DTOs. In a production setup this would be generated via OpenAPI → TypeScript codegen.

---

## Key Migration Risks & Mitigations

| Risk | Mitigation |
|---|---|
| Data format differences (C# decimal vs JS float) | BFF serialises all monetary values as strings; Angular parses into `number` for display |
| Session/auth parity | BFF adds `Authorization` header passthrough; no functional change in this phase |
| SEO regression (SPA is not SSR) | Use Angular Universal (SSR) for public-facing pages in a follow-on; internal finance app has no SEO requirement |
| Bundle size regression | Route-level lazy loading + tree-shaking; budget set in `angular.json` |
| Team skill gap (C# → TypeScript) | NgRx's explicit action/reducer/selector pattern is self-documenting; ADRs accelerate onboarding |
