# AGENTS.md — System Design Blueprint

Guidance for humans and coding agents contributing to this repository.

## Mission

Build a **real educational application** that teaches System Design reasoning — not memorization.

## Non-negotiables

- Portuguese UI/educational content; English technical terms preserved.
- English code, file names, docs, and suggested commit messages.
- No database in v1.
- No OpenAI key in the frontend.
- App must work with `AI_ENABLED=false`.
- Do not auto-commit, push, or publish.
- Do not invent passing test results.

## Compound Engineering loop

**Plan → Work → Review → Compound**

Capture reusable knowledge in:

- `docs/plans/`
- `docs/architecture/`
- `docs/decisions/`
- `docs/solutions/`
- `docs/design/`

## Critical path (offline-first)

1. App shell + visual identity
2. Nine lesson modules
3. Blueprint diagram
4. Capacity calculator
5. Decision matrix
6. Architecture builder + deterministic engine
7. Progressive e-commerce challenge

Then AI mentor, Docker, CI polish.

## Code map

| Path | Role |
|---|---|
| `frontend/src/modules/*` | Feature UIs |
| `frontend/src/data/*` | Educational knowledge base |
| `frontend/src/utils/capacity.ts` | Deterministic capacity math |
| `frontend/src/utils/decision-engine.ts` | Deterministic architecture recommendations |
| `backend/src/ai/*` | Optional OpenAI mentor |

## Testing expectations

- Always run capacity + decision-engine unit tests after formula/rule changes.
- Backend AI tests must mock OpenAI.
- Prefer vertical slices that leave `npm run dev` working.

## Design

Follow `docs/design/design.md` (Coders-inspired dark + `#44d62c`, Space Grotesk / IBM Plex Sans).
