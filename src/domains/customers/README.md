# Customers domain

**Owns:** the optional `Customer` record, matched by phone number.

**Responsible for:** finding-or-creating a customer by phone when it's useful (order
history, repeat-customer WhatsApp threading) — this is an enrichment, never a gate.
Checkout works without a `Customer` row at all (`Order.guestPhone` is enough).

**Does not own:** order data itself (→ `orders`).
