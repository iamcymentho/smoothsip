# Cart domain

**Owns:** the pre-checkout shopping cart (client-held, server-validated).

**Responsible for:** quantity/line validation, computing a *display* subtotal for the
customer's convenience. The cart's own totals are never trusted at checkout — `orders`
re-prices everything from `products` at submission time (CLAUDE.md §7 step 2-3).

**Does not own:** persisted order data (→ `orders`), stock reservation (→ `inventory`,
and only if/when a reservation model is adopted — see Phase 1 doc's open question).

**Structure:**
- `domain/` — cart line-item types and quantity-adjustment rules.
- `application/` — use-cases consumed by the storefront's client components.
