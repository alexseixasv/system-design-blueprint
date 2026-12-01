# ADR 0001 — Offline-first, no database in v1

## Status

Accepted

## Context

The first live masterclass is imminent. The product must teach System Design reasoning without operational drag.

## Decision

- Persist educational content as typed TypeScript modules.
- Persist user progress in LocalStorage with versioned keys (`sdb:v1:*`).
- Do not introduce PostgreSQL, Redis, Kafka, or auth providers in v1.
- Keep AI optional and backend-only.

## Consequences

- Fast local setup and static hosting support.
- Limited multi-device sync / multi-user collaboration until a future milestone.
