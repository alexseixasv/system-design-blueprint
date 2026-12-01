const API_KEY_PATTERN = /sk-[a-zA-Z0-9_-]+/g;
const BEARER_PATTERN = /Bearer\s+[a-zA-Z0-9._-]+/gi;

/**
 * Never leak API keys or raw provider payloads to clients.
 */
export function sanitizeErrorMessage(error: unknown): string {
  const raw =
    error instanceof Error
      ? error.message
      : typeof error === 'string'
        ? error
        : 'Unknown error';

  const scrubbed = raw
    .replace(API_KEY_PATTERN, '[REDACTED]')
    .replace(BEARER_PATTERN, 'Bearer [REDACTED]');

  if (/api[_ -]?key|authentication|unauthorized|401|invalid_api_key/i.test(scrubbed)) {
    return 'AI provider authentication failed. Check server configuration.';
  }

  if (/timeout|ETIMEDOUT|AbortError|timed out/i.test(scrubbed)) {
    return 'AI request timed out. Try again later.';
  }

  if (/rate limit|429|too many requests/i.test(scrubbed)) {
    return 'AI provider rate limit reached. Try again later.';
  }

  if (/schema|validation|parse|JSON/i.test(scrubbed)) {
    return 'AI returned an invalid response. Please try again.';
  }

  return 'AI request failed. Please try again later.';
}

export function scrubSecrets(value: string): string {
  return value
    .replace(API_KEY_PATTERN, '[REDACTED]')
    .replace(BEARER_PATTERN, 'Bearer [REDACTED]');
}
