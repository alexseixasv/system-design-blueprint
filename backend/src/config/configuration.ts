export type AppConfiguration = {
  port: number;
  nodeEnv: string;
  frontendUrl: string;
  openai: {
    apiKey: string;
    model: string;
  };
  ai: {
    enabled: boolean;
    maxOutputTokens: number;
    requestTimeoutMs: number;
  };
};

function parseBoolean(value: string | undefined, fallback = false): boolean {
  if (value === undefined || value === '') return fallback;
  return ['1', 'true', 'yes', 'on'].includes(value.toLowerCase());
}

function parsePositiveInt(
  value: string | undefined,
  fallback: number,
): number {
  const parsed = Number.parseInt(value ?? '', 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

export default (): AppConfiguration => ({
  port: parsePositiveInt(process.env.PORT, 3001),
  nodeEnv: process.env.NODE_ENV ?? 'development',
  frontendUrl: process.env.FRONTEND_URL ?? 'http://localhost:5173',
  openai: {
    apiKey: (process.env.OPENAI_API_KEY ?? '').trim(),
    model: (process.env.OPENAI_MODEL ?? 'gpt-4o-mini').trim() || 'gpt-4o-mini',
  },
  ai: {
    enabled: parseBoolean(process.env.AI_ENABLED, false),
    maxOutputTokens: parsePositiveInt(process.env.AI_MAX_OUTPUT_TOKENS, 2000),
    requestTimeoutMs: parsePositiveInt(process.env.AI_REQUEST_TIMEOUT_MS, 30_000),
  },
});
