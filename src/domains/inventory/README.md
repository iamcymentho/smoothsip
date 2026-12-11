# Inventory domain

**Owns:** stock levels, stock movements, low-stock alerting.

**The single most important rule in this domain (CLAUDE.md §6):** never read-check-write.
Every stock decrement is an atomic conditional `UPDATE ... WHERE available_quantity >= qty`,
executed inside the same DB transaction as the payment confirmation that triggers it.
A manual admin adjustment always writes an `InventoryMovement` row — `available_quantity`
is never edited directly without one.

**Does not own:** payment state (→ `payments`), order status (→ `orders`). This domain only
answers "is there stock" and "take/return stock" — it never decides whether to sell.

**Structure:**
- `domain/` — the atomic decrement/restock operations and their invariants.
- `application/` — use-cases (`decrementStockForOrder`, `adjustStock`, `listLowStock`).
- `infrastructure/` — Prisma-backed repository.
