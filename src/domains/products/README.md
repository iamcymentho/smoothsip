# Products domain

**Owns:** product catalog, categories, product images, pricing.

**Responsible for:** listing/searching products, resolving a product by slug, validating
product data on create/update (admin), computing the authoritative price used at checkout.

**Does not own:** stock levels (→ `inventory`), cart contents (→ `cart`), order history
(→ `orders`). A product can exist with zero stock — availability is Inventory's concern.

**Structure:**
- `domain/` — types and invariants (e.g. a product's price can never be negative).
- `application/` — use-cases (`listProducts`, `getProductBySlug`, `createProduct`).
- `infrastructure/` — Prisma-backed repository implementing the domain's repository interface.
