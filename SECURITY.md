# Security Policy

## Reporting

If you discover a security issue, please open a private security advisory or contact the repository maintainers. Do not open a public issue for active secret exposure.

## Security model

- OpenAI API keys are backend-only.
- AI is disabled by default (`AI_ENABLED=false`).
- User-provided prompts are treated as untrusted data.
- Backend uses Helmet, CORS allowlisting, validation pipes, rate limiting, timeouts, and output schema validation.
- LocalStorage stores educational progress only — never secrets.

## Before enabling AI publicly

Require an explicit access-control strategy (auth, IP allowlist, or private deployment). Do not expose an open OpenAI proxy on the public internet.
