# Administration domain

**Owns:** the admin-facing operations — order management, product/inventory
management, payment history views, audit logging.

**Responsible for:** every mutation an admin route performs writes an `AuditLog` row.
Role checks happen here, server-side, on every call — never inferred from a hidden
frontend button (CLAUDE.md §11).

**Does not own:** the actual business rules it orchestrates (those live in `orders`,
`inventory`, `products`, `payments`) — this domain is a thin, audited orchestration
layer over them for the admin surface specifically.
