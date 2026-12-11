# Payments domain

**Owns:** the Payment state machine, Paystack integration, webhook verification,
reconciliation.

**The two rules that matter most (CLAUDE.md §7):**
1. The frontend's "success" screen is never trusted. Every payment is verified
   server-side against Paystack's `/transaction/verify` API before `Payment.status`
   moves to `SUCCESSFUL`.
2. Every webhook is checked against `PaymentEvent.providerEventId` (a DB unique
   constraint) before processing — a replayed webhook is a no-op, not a second charge.

**Responsible for:** initializing transactions, verifying webhook signatures (raw body,
constant-time compare), the `PENDING → INITIALIZED → PROCESSING → SUCCESSFUL/FAILED/
ABANDONED → REFUND_PENDING → REFUNDED` state machine, financial reconciliation.

**Does not own:** deciding what happens to the order or stock when a payment succeeds
— it only flips `Payment.status`; `OrderService` and `InventoryService` react to that,
inside the same transaction.

**Structure:**
- `domain/` — `PaymentStatus` transition table.
- `application/` — use-cases (`initializePayment`, `handlePaystackWebhook`, `verifyTransaction`).
- `infrastructure/` — the Paystack HTTP adapter (isolated so it can be swapped — OCP).
