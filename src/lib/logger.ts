/**
 * Structured JSON logger (CLAUDE.md §14 Observability).
 * Every important business operation logs through this, carrying a correlation id
 * (order id, payment reference, webhook event id, job id) so a failure is traceable
 * end to end without waiting for a customer complaint.
 *
 * Deliberately dependency-free for now: one JSON line per event is enough for Vercel's
 * log drain / Sentry breadcrumbs. Revisit only if log volume or querying needs justify
 * pulling in pino.
 */

type LogLevel = "debug" | "info" | "warn" | "error";

export interface LogContext {
  correlationId?: string;
  orderId?: string;
  paymentReference?: string;
  webhookEventId?: string;
  jobId?: string;
  [key: string]: unknown;
}

const SENSITIVE_KEYS = new Set([
  "password",
  "secret",
  "token",
  "authorization",
  "cardNumber",
  "cvv",
  "pin",
]);

function redact(context: LogContext): LogContext {
  const safe: LogContext = {};
  for (const [key, value] of Object.entries(context)) {
    safe[key] = SENSITIVE_KEYS.has(key.toLowerCase()) ? "[redacted]" : value;
  }
  return safe;
}

function write(level: LogLevel, message: string, context: LogContext = {}) {
  const entry = {
    level,
    message,
    timestamp: new Date().toISOString(),
    ...redact(context),
  };
  const line = JSON.stringify(entry);
  if (level === "error") {
    console.error(line);
  } else if (level === "warn") {
    console.warn(line);
  } else {
    console.log(line);
  }
}

export const logger = {
  debug: (message: string, context?: LogContext) => write("debug", message, context),
  info: (message: string, context?: LogContext) => write("info", message, context),
  warn: (message: string, context?: LogContext) => write("warn", message, context),
  error: (message: string, context?: LogContext) => write("error", message, context),
};
