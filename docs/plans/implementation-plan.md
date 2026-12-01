# Implementation Plan — System Design Blueprint

## Status

- Started: 2026-12-01
- Methodology: Compound Engineering (Plan → Work → Review → Compound)
- Priority: Critical path for live 90-minute masterclass

## Repository Discovery

- Repo was empty except `.gitattributes` and initial commit.
- Visual reference https://www.coders.com.br/ inspected successfully.
- Primary accent extracted: `#44d62c`; dark neutrals `#171717` / `#242424`.
- No Compound Engineering plugin available; methodology applied manually via `docs/`.

## Architecture Decisions (initial)

| Decision | Choice | Why |
|---|---|---|
| Monorepo | npm workspaces (`frontend`, `backend`) | Simple, no Turborepo overhead for MVP |
| Persistence | Static TS/JSON + LocalStorage | No DB required |
| AI | NestJS + OpenAI SDK, disabled by default | Secure key handling + offline-first |
| Diagrams | `@xyflow/react` | Interactive educational diagrams |
| State | Zustand + versioned persist | Lesson progress + builder state |
| UI | Tailwind + light shadcn-style primitives | Fast, maintainable |

## Critical Path (must work without backend)

1. App shell + Coders-inspired visual identity
2. Nine educational modules with real content
3. Universal architecture blueprint (React Flow)
4. Capacity calculator (deterministic + tested)
5. Decision matrix (search/filter)
6. Architecture builder + decision engine
7. Progressive e-commerce challenge

Then: AI mentor, Docker, CI, public docs polish.

## Milestones

### M0 — Discovery & Planning ✅

- [x] Inspect repo
- [x] Analyze visual reference
- [x] `docs/design/design.md`
- [x] `docs/plans/implementation-plan.md`
- [ ] `docs/architecture/overview.md`

### M1 — Project Foundation

- Workspace scripts, Vite React TS frontend, NestJS backend
- Layout, routing, theme tokens, sidebar, Masterclass/Playground modes

### M2 — Educational Masterclass

- Modules 01–09 content (pt-BR + English technical terms)
- Knowledge base ≥40 components
- Progress + presentation mode

### M3 — Calculator & Decision Matrix

- Formulas + unit tests
- Calculator UI + scenarios
- Searchable decision matrix ≥24 rows

### M4 — Architecture Builder

- React Flow builder, palette, undo/redo, import/export JSON
- Deterministic recommendation engine
- Local persistence

### M5 — Challenges & Interview Framework

- 10 challenges + progressive e-commerce rounds
- Interview framework + checklist export

### M6 — AI Mentor

- NestJS endpoints, Zod/class-validator contracts
- Offline fallback + backend tests

### M7 — Quality & Public Readiness

- Lint, typecheck, tests, builds
- README, CONTRIBUTING, SECURITY, AGENTS, CI, Docker
- Final delivery report

## Risks

| Risk | Mitigation |
|---|---|
| Scope too large for one pass | Vertical slices; critical path first |
| React Flow complexity | Start with custom nodes + core CRUD |
| Content volume | Typed data files; reuse KB across modules |
| OpenAI dependency | Offline-first; AI disabled by default |
| Hostinger static deploy | Mode A works without backend |

## Assumptions

- Portuguese UI/content; English code/docs/commits.
- No auth in v1.
- MIT license recommended but not applied without owner confirmation.
- No automatic git commits/pushes.

## Suggested commit cadence

After each milestone, record suggested commit title/description for GitHub Desktop (do not auto-commit).
