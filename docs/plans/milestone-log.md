# Milestone Log

## M0 — Discovery & Planning

- Inspected empty repo + Coders visual reference (`#44d62c`, neutrals, nexa-like typography mapped to Space Grotesk / IBM Plex Sans).
- Created design system, architecture overview, implementation plan.

**Suggested commit**
- Title: `docs: add design system and implementation plan`
- Description: Capture Coders-inspired tokens and Compound Engineering plan for the masterclass MVP.

## M1 — Project Foundation

- npm workspaces monorepo (`frontend`, `backend`)
- App shell, routing, theme tokens, Masterclass/Playground modes

**Suggested commit**
- Title: `feat: scaffold monorepo app shell and visual identity`
- Description: Establish Vite/React and NestJS workspaces with Coders-inspired dark UI shell.

## M2–M5 — Educational core + interactive tools

- 9 lesson modules with real Portuguese content
- Knowledge base (50+ components), decision matrix, calculator, builder, challenges, interview checklist

**Suggested commit**
- Title: `feat: ship offline masterclass modules and interactive tools`
- Description: Deliver blueprint, calculator, matrix, builder, challenges, and interview framework without requiring AI.

## M6 — AI Mentor

- NestJS `/api/ai/*` endpoints, schema validation, disabled-by-default offline fallback

**Suggested commit**
- Title: `feat: add optional NestJS AI mentor with offline fallback`
- Description: Secure backend OpenAI integration that stays off by default and never blocks deterministic learning.

## M7 — Public readiness

- CI, Docker Compose, README/SECURITY/CONTRIBUTING/AGENTS, builds + tests green

**Suggested commit**
- Title: `chore: prepare public repository docs, CI, and Docker`
- Description: Add deployment/docs/CI assets for open-source and classroom delivery.
