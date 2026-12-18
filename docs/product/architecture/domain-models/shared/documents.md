# Documents (Shared)

## Purpose

Shared document concepts for receipts, labels, manuals, SDS files, photos, and other source files referenced by Products, Property, Equipment, and Maintenance.

## Ownership

Documents is a shared kernel-style model: metadata and retention rules are shared; **owning context** supplies the reason a document exists (e.g. purchase receipt vs equipment manual).

| Document kind | Typical owner context |
|---------------|----------------------|
| Receipt / invoice | Products / Purchasing |
| Product label / SDS | Products |
| Equipment manual / warranty | Equipment |
| Site photo | Property / Maintenance |
| Project drawing | Maintenance / Property |

## Ubiquitous Language

| Term | Definition |
|------|------------|
| Document | A stored file or external URI with typed metadata |
| Source Document | Original evidence (receipt photo, PDF manual) |
| Attachment | A document linked to a domain entity |
| Retention Policy | How long a document is kept and when it may be deleted |

## Business Rules

- Inventory and purchasing keep **stable references** to documents; they do not embed file bytes in event payloads ([ADR-0002](../../adr/adr-0002-event-driven-product-lifecycle.md)).
- Users can export and delete their documents (User Owns Their Data).
- Recognition / OCR outputs are proposals until accepted; source documents remain authoritative.
- Binder Markdown may **link** to documents; MkDocs itself is not the binary store for V1+.

## Conceptual Model

```mermaid
classDiagram
    class Document {
        +DocumentId id
        +DocumentKind kind
        +string contentType
        +uri location
        +datetime capturedAt
    }
    class DocumentLink {
        +string ownerType
        +string ownerId
        +string role
    }

    Document "1" --> "*" DocumentLink
```

## Open Questions

- Local-first binary storage vs object storage for sync
- Privacy rules for EXIF / GPS in photos
- Whether SDS libraries are shared globally or per household

## Related Binder

- Equipment manuals linked from [Equipment](../../../../binder/house/equipment.md)
- Receipts referenced conceptually from [Product Log](../../../../binder/house/product-log.md) purchase fields
