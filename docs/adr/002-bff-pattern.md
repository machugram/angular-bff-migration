# ADR-002: Backend-for-Frontend (BFF) Pattern

**Status**: Accepted  
**Date**: 2024-01-10  
**Deciders**: Engineering Lead, Backend Lead

---

## Context

The legacy MVC controllers served both HTML and data — they were tightly coupled to the view. Migrating to an SPA means we need a JSON API. The backend is being split into domain microservices (accounts, transactions, invoicing). The SPA should not call each service directly because:

1. **Chattiness**: the dashboard alone needs data from 4 services — 4 separate HTTP calls from the browser, each with latency and CORS setup
2. **Data shape mismatch**: services return domain objects; the UI needs view models (e.g., dashboard summary cards with aggregated totals)
3. **Auth surface**: each service would need to validate tokens; centralising in BFF reduces the attack surface
4. **Versioning**: services can evolve independently; the BFF absorbs breaking changes before they reach the SPA

## Decision

Introduce a **Backend-for-Frontend** layer that:
- Is owned by the frontend team
- Aggregates calls to downstream domain services
- Returns UI-shaped DTOs
- Handles CORS, session passthrough, and input validation

## BFF Contract Principles

1. **One BFF per client type** (web SPA gets one; if we add a mobile app it gets its own)
2. **BFF does not contain business logic** — it orchestrates and shapes data only
3. **All monetary values serialised as JSON numbers** with 2 decimal precision
4. **HTTP 422 for validation errors**, HTTP 500 only for unexpected failures
5. **OpenAPI spec auto-generated** — SPA team can inspect contracts without reading source

## Options Considered

| Option | Pros | Cons |
|---|---|---|
| Direct service calls from SPA | Simple, no extra hop | CORS on every service, chatty, no aggregation |
| API Gateway (Kong / AWS API GW) | Infrastructure-level, no custom code | No aggregation/transformation; still chatty; complex to configure |
| BFF (chosen) | Aggregation, UI-shaped responses, team owns it | Extra deployment unit |
| GraphQL Gateway | Flexible queries, single endpoint | Overkill for this problem; N+1 risk; team unfamiliar |

## Consequences

- SPA never calls downstream services directly — the BFF is the single origin
- BFF must be deployed alongside the SPA (or proxied from the same origin)
- `dashboard/summary` endpoint demonstrates aggregation: combines accounts totals + recent transactions + outstanding invoices in a single response
- If a downstream service is slow, the BFF must handle timeouts and return partial data gracefully
