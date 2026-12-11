import { z } from "zod";

/**
 * Fail-fast environment validation (CLAUDE.md §4, §10, §19 Phase 2).
 * Import this module anywhere env vars are read — never read process.env directly
 * elsewhere, so a missing/malformed secret breaks the build or boot, not a request.
 */
const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),

  DATABASE_URL: z.url(),

  UPSTASH_REDIS_REST_URL: z.url().optional(),
  UPSTASH_REDIS_REST_TOKEN: z.string().min(1).optional(),

  PAYSTACK_SECRET_KEY: z.string().min(1).optional(),
  PAYSTACK_PUBLIC_KEY: z.string().min(1).optional(),

  WHATSAPP_CLOUD_API_TOKEN: z.string().min(1).optional(),
  WHATSAPP_PHONE_NUMBER_ID: z.string().min(1).optional(),
  WHATSAPP_WEBHOOK_VERIFY_TOKEN: z.string().min(1).optional(),
  WHATSAPP_APP_SECRET: z.string().min(1).optional(),

  AUTH_SECRET: z.string().min(1).optional(),

  SENTRY_DSN: z.url().optional(),

  BLOB_READ_WRITE_TOKEN: z.string().min(1).optional(),
});

export type Env = z.infer<typeof envSchema>;

function loadEnv(): Env {
  const parsed = envSchema.safeParse(process.env);
  if (!parsed.success) {
    console.error(
      "[env] Invalid or missing environment variables:\n" +
        JSON.stringify(parsed.error.format(), null, 2),
    );
    throw new Error("Invalid environment configuration. See logged details above.");
  }
  return parsed.data;
}

export const env = loadEnv();
