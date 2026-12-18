# Data Templates

Canonical Markdown record shapes for the Property Binder. Use these templates when creating or revising binder pages so the same knowledge can later export to JSON/CSV and feed PropertyOps experiences.

Related: [ADR-0001 Markdown First](architecture/adr/adr-0001-markdown-first.md), [ADR-0003 Binder Records and Export](architecture/adr/adr-0003-binder-records-and-export.md), [Principles](principles.md) (Document Once, Publish Many).

---

## Conventions

### Identifiers

- Every durable record has an `Id` field (kebab-case, stable once published).
- Prefix by type: `equip-`, `vendor-`, `inv-`, `product-`, `recipe-`, `zone-`, `project-`, `drainage-`, `lawn-problem-`, `log-entry-`.
- Reference other records by Id in prose or tables; do not renumber Ids when reordering lists.

### Property tables

Prefer a two-column `| Property | Value |` table for record metadata. Use wider tables for inventories, calendars, and logs.

### Unknown values

Write `unknown` (or leave a checklist item open). Do not invent measurements, prices, or dates.

### Required vs optional

| Field | Required on create | Notes |
|-------|--------------------|-------|
| Id | Yes | Stable key |
| Status | Yes when lifecycle applies | Active, Open, Completed, etc. |
| Name / title | Yes | Human label |
| Dates | When known | Prefer `YYYY-MM-DD`; otherwise season + year |
| Links | Optional | Relative Markdown links to related pages |

---

## Equipment

```markdown
## {Equipment Name}

| Property | Value |
|----------|-------|
| Id | equip-… |
| Category | Irrigation / Lawn Care / … |
| Manufacturer | |
| Model | |
| Serial Number | unknown |
| Purchase Date | unknown |
| Purchase Price | unknown |
| Purchased From | vendor-… or unknown |
| Location | |
| Status | Active |

### Warranty
| Property | Value |
|----------|-------|
| Warranty | |
| Expiration | unknown |
| Registration Complete | unknown |
| Receipt Stored | unknown |

### Documents
| Document | Link |
|----------|------|
| Manual | |

### Maintenance
| Property | Value |
|----------|-------|
| Last Inspection | unknown |
| Next Inspection | |
| Maintenance Interval | |

### Consumables
- …

### Notes
…
```

Binder example: [Equipment](../binder/house/equipment.md).

---

## Product (catalog / product log)

```markdown
## {Product Name}

| Property | Value |
|----------|-------|
| Id | product-… |
| Category | |
| Manufacturer | |
| NPK | optional |
| Package Size | |
| Purchase Date | unknown |
| Purchase Price | unknown |
| Status | In Stock / Out / Discontinued |

### Purpose
- …

### Application
| Property | Value |
|----------|-------|
| Typical Rate | |
| Application Method | |
| Best Season | |
| Water In | Yes / No / n/a |
```

Binder example: [Product Log](../binder/house/product-log.md). Inventory quantities live on [Inventory](../binder/house/inventory.md) (`inv-…` rows), not only on the product page.

---

## Vendor

```markdown
## {Vendor Name}

| Property | Value |
|----------|-------|
| Id | vendor-… |
| Type | |
| Location | |
| Contact | unknown |
| Website | unknown |
| Status | Active / Needed |

### Products Purchased
- …
```

Binder example: [Vendors](../binder/house/vendors.md).

---

## Recipe

```markdown
## {Recipe Name}

| Property | Value |
|----------|-------|
| Id | recipe-… |
| Mix Basis | Per 1 gallon / Per 1,000 sq ft / … |
| Cadence | e.g. every 3 weeks |
| Season | Spring / Summer / Fall |

### Ingredients
| Product Id | Product | Amount | Unit |
|------------|---------|-------:|------|
| product-… | | | |

### Purpose
- …

### Notes
…
```

Binder examples: [Fertilizer Recipe](../binder/lawn/fertilizer-recipe.md), [Shrubs](../binder/landscaping/shrubs.md).

---

## Zone

```markdown
| Station | ID | Rachio name | Area served | Head type | Exposure | Walk date | Latest test |
|---------|----|-------------|-------------|-----------|----------|-----------|-------------|
| n | `zone-nn` | Unknown | Unknown | Unknown | Unknown | — | Untested |
```

Keep the zone ID when the controller nickname changes. Link the latest valid test from the zone map and keep dated measurements in [Catch Can Testing](../binder/irrigation/catch-can-test.md).

Binder example: [Zone Map](../binder/irrigation/zone-map.md).

---

## Application / log entry

```markdown
### {Event Title}

| Property | Value |
|----------|-------|
| Id | log-entry-… |
| Date | YYYY-MM-DD or unknown |
| Status | Completed / Planned |
| Recipe Id | recipe-… (if applicable) |
| Product Ids | product-… |
| Zone Ids | zone-… |
| Area | |

Notes:

- …
```

Or tabular:

```markdown
| Date | Recipe / Product | Zones | Notes |
|------|------------------|-------|-------|
```

Binder example: [2026 Lawn Log](../binder/logs/2026-lawn-log.md). Use its [fertilizer application template](../binder/logs/2026-lawn-log.md#copyable-application-entry) for actual quantities and confirmed stock movements.

---

## Project

```markdown
### {Project Name}

| Property | Value |
|----------|-------|
| Id | project-… |
| Status | Open / Completed |
| Priority | High / Medium / Low |
| Binder | relative links |
| Goal | |
| Next Step | |
| Blockers | |
```

Binder examples: [Project Backlog](../projects/backlog.md), [Completed Projects](../projects/completed-projects.md).

---

## Problem area / site feature

```markdown
## {Name}

| Property | Value |
|----------|-------|
| Id | lawn-problem-… / drainage-… / retaining-wall-… |
| Location | |
| Status | Open / Monitoring / Resolved |
| Linked Zones | zone-… |

### Symptoms / Issues
- …

### Actions Taken
| Date | Action | Result |
|------|--------|--------|

### Next Actions
- [ ] …
```

Binder examples: [Problem Areas](../binder/lawn/problem-areas.md), [Drainage](../binder/landscaping/drainage.md), [Retaining Wall](../binder/landscaping/retaining-wall.md).

---

## Page checklist (before merge)

- [ ] Stable Ids on new durable records
- [ ] `unknown` used instead of guessed facts
- [ ] Cross-links to related binder pages
- [ ] Nav entry in `mkdocs.yml` if this is a new top-level binder page
- [ ] No duplicate parallel page for the same playbook/record
