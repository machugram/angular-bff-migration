# ADR-004: Python FastAPI as the BFF Implementation

**Status**: Accepted  
**Date**: 2024-01-12  
**Deciders**: Engineering Lead, Backend Lead

---

## Context

ADR-002 established the BFF pattern. This ADR chooses the implementation language and framework.

## Decision

**Python 3.13 + FastAPI** for the BFF.

## Options Considered

| Option | Pros | Cons |
|---|---|---|
| Python FastAPI (chosen) | Type-safe (Pydantic), auto OpenAPI, async, very fast to develop | Not the legacy stack |
| ASP.NET Core Minimal API | Same ecosystem as legacy, C# team already proficient | Requires .NET SDK; heavyweight for a BFF |
| Node.js + Express | Same language as Angular (TS) | No built-in validation; manual OpenAPI |
| Node.js + NestJS | Mirrors Angular architecture (decorators, DI, modules) | Heavier than needed for a BFF; slower cold start |
| Go + chi | Tiny binary, fast | New language for the team; no Pydantic-equivalent |

## Rationale

1. **Pydantic models** provide runtime validation and auto-generate the OpenAPI spec — the SPA team can read `http://localhost:8000/docs` and see every endpoint, its request body schema, and response shape. This replaces the legacy "ask a backend dev" workflow.
2. **FastAPI's async** support means downstream service calls (in production) can be parallelised with `asyncio.gather` — critical for the `/dashboard` aggregation endpoint.
3. **Python** has first-class support for financial arithmetic via the `decimal` module — avoiding floating-point rounding issues in monetary calculations.
4. **Development speed**: a new BFF route takes ~15 lines across router + service + repository, vs ~60 lines in a .NET controller/service/repository.

## Layered Architecture

```
bff/app/
├── routers/      ← HTTP routing + request/response serialisation (FastAPI)
├── services/     ← Business logic (aggregation, calculation, filtering)
├── repositories/ ← Data access (reads JSON; in production would call microservices)
├── models/       ← Pydantic DTOs (request + response shapes)
└── data/         ← Mock JSON files (one per domain = one "microservice")
```

The `routers/` layer is the only layer that imports FastAPI. Services are plain Python classes; repositories are plain Python classes. This makes services and repositories 100% unit-testable without mocking HTTP.

## Consequences

- BFF is a separate deployment unit (Docker container or Lambda)
- Auto-generated OpenAPI spec at `/docs` replaces hand-written API documentation
- Pydantic field names use `snake_case`; Angular TypeScript uses `camelCase` — the BFF serialises using `alias_generator = to_camel` so Angular receives camelCase JSON without custom mapping
- All monetary values are `Decimal` in Python, serialised as JSON numbers — never floats
