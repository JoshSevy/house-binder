# Content Platform Architecture

## Purpose

Describe how House Binder knowledge becomes reusable building blocks for PropertyOps experiences (MkDocs site today; web, native mobile, and desktop later) **without** choosing frameworks yet.

Aligns with [PropertyOps Foundation](../propertyops-foundation.md), [Principles](../principles.md), [ADR-0001](adr/adr-0001-markdown-first.md), and [ADR-0003](adr/adr-0003-binder-records-and-export.md).

---

## Layers

```mermaid
flowchart TD
  knowledge[KnowledgeLayer_MarkdownBinder]
  records[RecordLayer_TemplatesAndIds]
  domain[DomainLayer_BoundedContexts]
  experience[ExperienceLayer_Adapters]

  knowledge --> records
  records --> domain
  domain --> experience
```

### 1. Knowledge layer

Operational truth written for humans: lawn programs, logs, equipment notes, projects.

- Location: `docs/binder/`, `docs/projects/`, `docs/seasonal-calendar.md`
- Must remain useful with only MkDocs / Git

### 2. Record layer

Stable shapes and Ids so knowledge can be parsed and exported.

- [Data Templates](../data-templates.md)
- [ADR-0003 Binder Records and Export](adr/adr-0003-binder-records-and-export.md)
- Derived JSON/CSV is a projection, not a second conflicting source of truth while Markdown-first holds

### 3. Domain layer

Meaning, invariants, and events independent of UI.

- [Domain models](domain-models/README.md)
- [Glossary](../domain-model.md)
- [User stories](../user-stories.md)
- ADRs for material decisions (inventory events, export)

### 4. Experience layer

Adapters that present or act on the same domain:

| Adapter | Role today | Future |
|---------|------------|--------|
| MkDocs Material site | Primary published binder | Remains documentation surface |
| Web app | Not started | CRUD + dashboards (V1+) |
| Native mobile | Not started | Field logging, offline (roadmap) |
| Desktop | Not started | Optional thick client / sync |
| Integrations | Notes only (Rachio, weather) | Provider adapters, not domain owners |

Experiences **must not** redefine product, zone, or task meaning. They map to domain language.

---

## Data flow (V0 → V1)

```mermaid
flowchart LR
  author[AuthorMarkdown]
  site[MkDocsSite]
  export[StructuredExport]
  app[(FutureAppStore)]
  clients[WebMobileDesktop]

  author --> site
  author --> export
  export --> app
  app --> clients
  clients -->|"Markdown export"| author
```

1. Author binder pages using templates
2. Publish site for human use
3. When V1 exists, import structured records (or sync from app) keyed by Id
4. Apps remain able to export Markdown so users own their data

---

## Offline and sync (principles only)

- Offline-first is a product principle; sync protocol is still deferred
- Prefer append-only inventory transactions ([ADR-0002](adr/adr-0002-event-driven-product-lifecycle.md)) as sync units
- Conflict resolution must preserve audit history; no silent quantity overwrites
- Markdown export remains a recovery and portability path

---

## What stays undecided

Per [Architecture Backlog](backlog.md):

- Database / event store
- API style
- Service topology
- Mobile and web frameworks
- OCR, barcode, AI, commerce providers

---

## Success criteria for this architecture

A new contributor can answer:

1. **What to write** — binder pages for real property facts
2. **How to shape it** — data templates and Ids
3. **What it means** — domain models and glossary
4. **What not to decide yet** — framework and infrastructure backlog items

---

## Related

- [Roadmap](../roadmap.md)
- [Home](../../index.md)
