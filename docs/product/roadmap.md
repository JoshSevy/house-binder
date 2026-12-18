# Product Roadmap

## V0 — Markdown Binder (current)

- Operational Property Binder content (lawn, irrigation, landscaping, house, logs, projects)
- Data templates and stable record Ids ([Data Templates](data-templates.md), [ADR-0003](architecture/adr/adr-0003-binder-records-and-export.md))
- Domain models for Products, Property, Maintenance, Scheduling, and shared concepts
- Content platform layering documented ([Content Platform](architecture/content-platform.md))
- Published MkDocs site

**Exit criteria:** Seasonal maintenance can run from the site; no empty Property Binder nav pages; templates + domain language ready for V1.

--------------------

## V1 — CRUD application

Depends on V0 record layer + domain models.

- Properties, areas, zones
- Recipes and products
- Tasks / occurrences and logs
- Photos and document links
- Import/export with Markdown and structured formats

--------------------

## V2 — Notifications and scheduling

- Notification policy and delivery adapters
- Seasonal / calendar-driven occurrences
- Reschedule and skip with history

--------------------

## V3 — Integrations and assistance

- Weather
- Irrigation providers (e.g. Rachio) as adapters
- AI assistance grounded in binder/domain data

--------------------

## V4 — Platform ecosystem

- Marketplace / affiliate (trust-preserving)
- Public API
- Multiple users / households
