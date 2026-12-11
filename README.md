# SmoothSip

Ordering, payment and inventory platform for a parfait and yogurt business.
Governed by [CLAUDE.md](./CLAUDE.md) — read it before working on this repo.

See the Phase 1 architecture doc (database ERD, state machines, checkout/payment
sequence, API contract, threat model) for the design this codebase implements.

## Stack

Next.js (App Router) + TypeScript + Tailwind + shadcn/ui · PostgreSQL (Neon) via
Prisma 6 + the Neon serverless adapter · Paystack · WhatsApp Cloud API · Upstash
Redis · Vercel Blob · Auth.js.

## Getting started

```bash
cp .env.example .env     # fill in real values once Neon/Paystack/WhatsApp are provisioned
npm install
npm run prisma:generate
npm run dev
```

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Local dev server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run format` / `format:check` | Prettier |
| `npm run prisma:generate` | Regenerate the Prisma client after a schema change |

## Project layout

- `src/app/` — routes (presentation layer).
- `src/domains/` — business domains (Products, Inventory, Cart, Orders, Payments,
  Customers, Notifications, Administration, Authentication, Reporting). Each has
  its own README describing what it owns and does not own — read it before adding
  code to a domain.
- `src/lib/` — cross-cutting infrastructure: `db.ts` (Prisma client), `env.ts`
  (validated environment), `logger.ts` (structured logging).
- `prisma/schema.prisma` — the database schema (mirrors the Phase 1 ERD).

## Status

Phase 2 (Foundation) in progress: repo scaffold, schema, env validation, logging,
error boundary, and CI are in place. Still open before Phase 3: Neon database
provisioned, first migration run, Paystack/WhatsApp credentials, Vercel staging
deployment connected.
