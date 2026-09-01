# Architecture Decision Records

Architecture Decision Records (ADRs) preserve consequential project choices, their evidence, alternatives, and status.

## Statuses

- `PROPOSED` — ready for review; not yet authoritative.
- `ACCEPTED` — adopted project decision.
- `SUPERSEDED` — replaced by a later ADR; retained for history.
- `REJECTED` — considered and declined.
- `DEFERRED` — unresolved pending named evidence or authority.

## Rules

- Use one decision per file.
- Do not edit an accepted decision to hide changed thinking; supersede it.
- Link affected requirements, schemas, releases, and implementation work.
- Identify existing evidence, assumptions, and non-claims.
- A prototype or passing test does not automatically accept an ADR.

## Index

- [ADR-0001: Adopt the continuity loop as the governing product architecture](./ADR-0001-continuity-loop.md) — `PROPOSED`
- [ADR-0001 readiness assessment — 2026-08-14](./ADR-0001-READINESS-2026-08-14.md) — `NOT READY FOR ACCEPTANCE`; assessment only
- [ADR-0002: Recognize Greco Continuity as a World and incubate sovereign sibling Worlds](./ADR-0002-greco-world-and-sovereign-siblings.md) — `ACCEPTED — SEMANTIC ARCHITECTURE ONLY`
- [ADR-0003: Build reusable World Knowledge and Continuity infrastructure](./ADR-0003-world-knowledge-continuity-substrate.md) — `ACCEPTED — ARCHITECTURAL CONSTRAINT (GENERIC/PROFILE BOUNDARY ONLY)`

## Template

```markdown
# ADR-NNNN: Decision title

- Status: PROPOSED
- Date: YYYY-MM-DD
- Deciders: [names/roles]
- Affected areas: [documents/modules]

## Context

## Decision

## Consequences

## Alternatives considered

## Evidence required

## Non-claims
```
