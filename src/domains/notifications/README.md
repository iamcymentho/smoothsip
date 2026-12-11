# Notifications domain

**Owns:** the transactional outbox and WhatsApp Cloud API integration.

**The rule that matters (CLAUDE.md §9):** a WhatsApp send failure must never roll back
a confirmed, paid order. `OutboxEvent` rows are written inside the *same* DB transaction
as the order/payment/inventory change; a separate background worker picks them up,
sends the WhatsApp message, and retries with exponential backoff + jitter on failure,
independent of the checkout request.

**Responsible for:** processing pending `OutboxEvent`s, sending via the WhatsApp Cloud
API, recording `Notification` delivery status, dead-lettering after retry exhaustion.

**Does not own:** deciding *when* to notify (→ `orders`/`payments` write the OutboxEvent)
— this domain only delivers what's already queued.

**Structure:**
- `application/` — the outbox worker/poller, `sendWhatsAppTemplate`.
- `infrastructure/` — the WhatsApp Cloud API HTTP adapter.
