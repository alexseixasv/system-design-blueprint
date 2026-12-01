import {
  sanitizeErrorMessage,
  scrubSecrets,
} from './sanitize-error-message';

describe('sanitizeErrorMessage', () => {
  it('redacts API keys from messages', () => {
    expect(scrubSecrets('key sk-abc123SECRET and done')).toContain('[REDACTED]');
    expect(scrubSecrets('key sk-abc123SECRET and done')).not.toContain('sk-abc');
  });

  it('maps auth failures to a safe message', () => {
    expect(
      sanitizeErrorMessage(new Error('Incorrect API key provided: sk-test123')),
    ).toBe('AI provider authentication failed. Check server configuration.');
  });

  it('maps timeouts to a safe message', () => {
    expect(sanitizeErrorMessage(new Error('Request timed out'))).toBe(
      'AI request timed out. Try again later.',
    );
  });
});
