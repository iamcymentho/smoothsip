# Orders domain

**Owns:** the Order/OrderItem lifecycle and the Order state machine.

**Responsible for:** creating an order from a validated cart (server-side re-priced),
enforcing the state machine from the Phase 1 doc (`PENDING_PAYMENT → CONFIRMED →
PROCESSING → READY → OUT_FOR_DELIVERY → COMPLETED`, plus `CANCELLED` / `PAYMENT_FAILED`).
No transition skips a step — `OrderService` is the only place allowed to change
`Order.status`, and it rejects any transition not in the explicit transition table.

**Does not own:** payment verification (→ `payments` — Order only reacts to
`Payment.status === SUCCESSFUL`), stock changes (→ `inventory`), notifications
(→ `notifications`, via an OutboxEvent written in the same transaction).

**Structure:**
- `domain/` — the `OrderStatus` transition table and `OrderService`.
- `application/` — use-cases (`createOrderFromCart`, `confirmOrder`, `advanceOrderStatus`).
- `infrastructure/` — Prisma-backed repository.
