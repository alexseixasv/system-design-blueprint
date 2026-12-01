# System Design Blueprint — Backend

NestJS API for the optional AI Mentor. The educational frontend works fully offline when AI is disabled.

## Setup

```bash
cp .env.example .env
# edit OPENAI_API_KEY / AI_ENABLED only if you want live AI
npm install
npm run dev -w backend
```

Default port: `3001`.

## Endpoints

| Method | Path | Notes |
|---|---|---|
| GET | `/api/health` | Liveness |
| GET | `/api/ai/status` | `{ enabled, configured, model, message }` |
| POST | `/api/ai/generate-challenge` | 503 when AI unavailable |
| POST | `/api/ai/evaluate-architecture` | Structured evaluation JSON |
| POST | `/api/ai/hint` | Progressive hint |
| POST | `/api/ai/stress-test` | Failure scenarios |
| POST | `/api/ai/simulate-interviewer` | Follow-up questions |

When `AI_ENABLED=false` or `OPENAI_API_KEY` is missing, POST endpoints return **HTTP 503** with `{ message, aiEnabled: false }`.

## Scripts

```bash
npm run dev -w backend
npm run typecheck -w backend
npm run test -w backend
npm run test:e2e -w backend
```
