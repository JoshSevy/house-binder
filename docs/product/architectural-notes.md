# Architectural Notes

Working notes that are not yet ADRs.

## Content platform

Layering (knowledge → records → domain → experience) is documented in
[Content Platform Architecture](architecture/content-platform.md).

## Frameworks

Web, mobile, and desktop framework choices remain deferred until V0 exit
criteria are met and V1 CRUD boundaries are stable. See
[Architecture Backlog](architecture/backlog.md).

## Sync

Offline-first sync needs a dedicated ADR before implementation. Prefer
append-only inventory transactions ([ADR-0002](architecture/adr/adr-0002-event-driven-product-lifecycle.md))
as the unit of conflict review.
