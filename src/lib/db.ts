import { PrismaClient } from "@prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";

/**
 * Prisma singleton, wired to Neon's serverless driver adapter (CLAUDE.md §5, §17).
 * The Neon adapter talks to Postgres over HTTP/WebSocket instead of holding a TCP
 * connection open — the right fit for Vercel's serverless functions, where a
 * classic connection pool would exhaust Neon's connection limit under concurrent
 * checkouts. Cached on `globalThis` in non-production so dev reloads don't spin up
 * a new client (and a new pool) on every file save.
 */
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function createPrismaClient() {
  const adapter = new PrismaNeon({ connectionString: process.env.DATABASE_URL });
  return new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
  });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
