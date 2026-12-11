# Reporting domain

**Owns:** read-only aggregation views for the owner — sales over time, best sellers,
payment/reconciliation summaries, low-stock reports.

**Responsible for:** database-level aggregation (never pulling full tables into
application code to sum in JS — CLAUDE.md §5 query-optimization rules apply here
most of all, since reports are the easiest place to accidentally write an
unbounded, unindexed query).

**Does not own:** any writes. This domain is read-only by construction.
