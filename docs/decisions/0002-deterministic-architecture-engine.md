# ADR 0002 — Deterministic architecture recommendations

## Status

Accepted

## Context

Guided Mode must generate explainable architectures even when OpenAI is unavailable.

## Decision

Use a typed rule engine (`frontend/src/utils/decision-engine.ts`) to recommend components from requirements. OpenAI may evaluate designs later, but never owns deterministic generation.

## Consequences

- Predictable classroom demos.
- Recommendations are educational starting points, not production blueprints.
