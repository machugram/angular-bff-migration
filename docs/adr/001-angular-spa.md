# ADR-001: Migrate to Angular SPA

**Status**: Accepted  
**Date**: 2024-01-10  
**Deciders**: Engineering Lead, Frontend Lead, Product

---

## Context

LedgerBook is an ASP.NET MVC application with server-rendered Razor views. Every page navigation triggers a full HTTP round-trip. State is held in `ViewBag` / `TempData` on the server; form submissions reload the page. As the product grew, this created:

- Sluggish UX (full-page reloads for in-page filter/sort operations)
- Difficulty adding interactive features (inline editing, live totals, keyboard shortcuts)
- Tightly coupled frontend and backend — a change to a view requires a backend deploy
- No reuse of server-rendered fragments; every partial view is duplicated markup

## Decision

Migrate to an **Angular 17 Single-Page Application** backed by a dedicated BFF API.

## Options Considered

| Option | Pros | Cons |
|---|---|---|
| Angular 17 SPA | Opinionated, enterprise-ready, strong typing, large ecosystem, teams already familiar with component model | Larger initial bundle than alternatives |
| React + Vite | Smaller bundle, faster tooling | No opinionated structure → needs extra decisions (router, forms, DI) |
| HTMX (progressive enhancement) | Minimal JS, server still owns views | Doesn't support complex interactive state (trial balance editing, multi-line journal entries) |
| Blazor WebAssembly | Stay in .NET ecosystem | 5–10MB WASM bundle; long startup; limited ecosystem vs Angular |

## Rationale

- Angular's **opinionated structure** (modules/components/services/DI) maps well onto the existing .NET layered architecture — onboarding existing C# developers is easier
- **Standalone components** (Angular 17) remove the NgModule ceremony, closing the ergonomics gap with React
- `@if` / `@for` block syntax replaces structural directives — template readability improves
- **TypeScript-first**: the existing team already writes C#; TypeScript's type system is familiar

## Consequences

- Bundle size: initial load ~250 KB gzipped (budgeted in `angular.json`)
- Route-level lazy loading required for all features to stay under budget
- Legacy ASP.NET application stays live during migration (Strangler Fig)
- New developer tooling: `ng cli`, `npm`, `jest` instead of `dotnet cli`, `msbuild`, `xUnit`
