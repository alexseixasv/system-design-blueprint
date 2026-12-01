# Architecture Overview

## System Context

```mermaid
flowchart LR
  User[Instructor / Student] --> FE[React Frontend Vite]
  FE -->|optional /api| BE[NestJS Backend]
  BE -->|when AI_ENABLED| OpenAI[OpenAI API]
  FE --> LS[(LocalStorage)]
  FE --> Static[(Static Educational Data)]
```

## Frontend Modules

| Module | Responsibility |
|---|---|
| `lessons` | 9 masterclass modules, progress, presentation |
| `blueprint` | Interactive 8-layer architecture catalog |
| `calculator` | Capacity estimation formulas + charts |
| `decision-matrix` | Searchable architectural decisions |
| `architecture-builder` | React Flow designer + decision engine |
| `challenges` | Predefined + progressive exercises |
| `ai-mentor` | Client for AI endpoints + offline fallbacks |
| `interview-framework` | 45-min structure + phrases + checklist |

## Backend Modules

| Module | Responsibility |
|---|---|
| `health` | Liveness |
| `ai` | Challenge generation, evaluation, hints, stress, interviewer |
| `evaluation` | Schema validation for structured AI outputs |
| `config` | Env-driven OpenAI and CORS settings |
| `common` | Filters, throttling helpers |

## Data Strategy

- Educational content: typed TypeScript modules under `frontend/src/data/`
- No database / Redis / Kafka in v1
- LocalStorage keys versioned (`sdb:v1:*`)
- Secrets only in backend `.env`

## Deployment Modes

1. **Static frontend** — AI gracefully disabled
2. **Full stack** — same-origin `/api` or configured `VITE_API_BASE_URL`

## Security Boundaries

- OpenAI key never shipped to the browser
- User content treated as untrusted input
- Rate limit + payload size limits + timeouts
- AI disabled by default (`AI_ENABLED=false`)
