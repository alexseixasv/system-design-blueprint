# System Design Blueprint

**From Requirements to Architecture**

> Learn how to design any system. Not how to memorize one.

Educational open-source application for a 90-minute System Design masterclass. It teaches a reusable architectural reasoning framework with capacity estimation, decision matrices, interactive diagrams, progressive challenges, and optional AI-assisted feedback.

This project is **inspired by** the visual language of [Coders](https://www.coders.com.br/) (dark-first + neon green accent) but is an **independent** educational product. It is not an official Coders product.

## Features

- **Masterclass Mode** — guided 9-module journey (~90 minutes)
- **Playground Mode** — experiment freely with the same tools
- **Universal Architecture Blueprint** — interactive React Flow catalog (8 layers, 50+ components)
- **Capacity Estimation Calculator** — deterministic formulas + scenarios + charts
- **Architecture Decision Matrix** — searchable problem → solution trade-offs
- **Architecture Builder** — drag/drop designer, guided recommendations, import/export JSON
- **Live Challenges** — 10 exercises + progressive e-commerce instructor scenario
- **Interview Framework** — 45-minute structure, English phrases, exportable checklist
- **AI Mentor (optional)** — NestJS + OpenAI; fully usable offline when disabled

## Architecture

```mermaid
flowchart LR
  User[Instructor / Student] --> FE[React Frontend Vite]
  FE -->|optional /api| BE[NestJS Backend]
  BE -->|when AI_ENABLED| OpenAI[OpenAI API]
  FE --> LS[(LocalStorage)]
  FE --> Static[(Typed Educational Data)]
```

## Tech Stack

| Area | Stack |
|---|---|
| Frontend | React, TypeScript, Vite, Tailwind CSS, React Flow, Zustand, Recharts, Vitest |
| Backend | NestJS, OpenAI SDK, Config, Throttler, Helmet, Jest |
| Persistence | Static TypeScript data + LocalStorage (no database) |

## Local Setup

```bash
npm install
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:3001

Useful scripts:

```bash
npm run dev:frontend
npm run dev:backend
npm run build
npm run lint
npm run typecheck
npm run test
```

## Environment

Copy `.env.example` to `.env` (and/or `backend/.env`):

```env
PORT=3001
NODE_ENV=development
OPENAI_API_KEY=
OPENAI_MODEL=gpt-4o-mini
FRONTEND_URL=http://localhost:5173
AI_ENABLED=false
AI_MAX_OUTPUT_TOKENS=2000
AI_REQUEST_TIMEOUT_MS=30000
```

- The OpenAI API key must **never** be exposed to the frontend.
- AI stays disabled by default. The educational app works fully without OpenAI.

Optional frontend:

```env
VITE_API_BASE_URL=
```

Leave empty to use same-origin `/api` via the Vite proxy.

## Deployment

### Mode A — Static Frontend

Build `frontend/dist` and host on static hosting (including Hostinger static plans).

- All educational modules, calculator, builder, challenges, and LocalStorage work.
- AI features gracefully degrade when no backend is available.

Configure SPA fallback to `index.html`.

### Mode B — Full Stack

Run frontend + NestJS behind Node hosting, a VPS, or Docker Compose with an optional Nginx reverse proxy. Prefer same-origin `/api`.

See `docs/architecture/overview.md` and `docker-compose.yml`.

## Testing

```bash
npm run test
```

Critical unit coverage includes capacity formulas and the deterministic decision engine. Backend tests cover health/AI disabled paths with mocked OpenAI (no paid calls).

## Documentation

- `docs/design/design.md` — design system
- `docs/plans/implementation-plan.md` — milestones
- `docs/architecture/overview.md` — system architecture
- `docs/decisions/` — ADRs
- `AGENTS.md` — contributor/agent guidance
- `CONTRIBUTING.md`
- `SECURITY.md`

## License

MIT is recommended for original project code, but a license file is not applied until the repository owner confirms.

## Roadmap

- PNG export for architecture diagrams
- Broader Playwright smoke coverage
- Additional guided challenges
- Optional authenticated AI access control for public deployments
