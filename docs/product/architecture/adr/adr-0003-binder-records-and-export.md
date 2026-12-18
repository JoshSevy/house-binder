# ADR-0003: Binder Records and Structured Export

## Status

Accepted

---

## Context

The Property Binder is Markdown-first ([ADR-0001](adr-0001-markdown-first.md)). PropertyOps will eventually need machine-readable property data for web, mobile, and desktop clients.

Without conventions, each page invents its own headings and tables, which blocks reliable import/export and breaks the “Document Once, Publish Many” principle.

---

## Decision

1. Binder pages remain human-authored Markdown as the source of truth for operational knowledge.
2. Durable records follow the shapes in [Data Templates](../../data-templates.md), including stable `Id` values.
3. Structured exports (JSON/CSV) are **derived** from binder Markdown (and later from an application database that can round-trip to Markdown). Markdown is never required to become non-editable to support apps.
4. Export mapping is record-oriented: one equipment record, product, zone, project, etc. maps to one structured object keyed by `Id`.
5. Unknown fields export as `null` or omit optional keys; they must not be filled with invented values by tooling.

### Illustrative export shape (non-normative)

```json
{
  "id": "equip-rachio-16",
  "type": "equipment",
  "manufacturer": "Rachio",
  "model": "16 Zone Controller",
  "serialNumber": null,
  "status": "Active",
  "sourcePath": "docs/binder/house/equipment.md"
}
```

Exact JSON Schema may evolve with the domain model; this ADR freezes the **direction**, not a wire format version.

---

## Consequences

### Positive

- Importers can key on `Id` and known property tables
- Binder stays useful offline and without PropertyOps
- Apps can treat MkDocs content as seed data and regression fixtures

### Negative

- Authors must follow templates when adding records
- Freeform prose pages still need a linked structured section when they represent durable entities

### Neutral

- Does not choose a database, API, or sync protocol
- Does not require YAML frontmatter; property tables are sufficient for V0

---

## Related Documents

- [ADR-0001 Markdown First](adr-0001-markdown-first.md)
- [Data Templates](../../data-templates.md)
- [PropertyOps Foundation](../../propertyops-foundation.md)
- [Content Platform Architecture](../content-platform.md)
