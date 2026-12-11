# Authentication domain

**Owns:** admin sign-in only. The storefront stays guest-friendly by design — customers
never need an account to order (CLAUDE.md §2, §13).

**Responsible for:** Auth.js session management for `AdminUser`, password hashing,
session expiration/revocation, brute-force rate limiting on login.

**Does not own:** authorization/role checks on individual admin actions — those live
next to the operation itself in `administration`, so "authenticated" is never confused
with "allowed to do this specific thing."
