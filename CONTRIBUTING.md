# Contributing

Thanks for helping improve System Design Blueprint.

## Development

1. Fork/clone the repository
2. `npm install`
3. `npm run dev`
4. Make focused changes
5. `npm run typecheck && npm run test && npm run build`

## Guidelines

- Prefer small, reviewable PRs.
- Keep educational content accurate and free of placeholder lorem ipsum.
- Avoid overengineering infrastructure (no DB/Redis/Kafka unless a future milestone requires it).
- Never commit secrets (`.env`, API keys, credentials).
- Document meaningful trade-offs in `docs/decisions/` or `docs/solutions/`.

## Content language

- UI and educational explanations: Brazilian Portuguese
- Technical terms: English
- Code/docs/commits: English

## Pull requests

Include:

- What changed and why
- How you tested it
- Any AI-related security considerations
