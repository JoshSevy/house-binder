# User Stories

Stories derived from real House Binder workflows. They guide PropertyOps V1+; they are not a commitment to UI chrome.

Format: **As a** homeowner **I want** … **so that** …

---

## Property knowledge

- **US-01** As a homeowner I want a single place for equipment models, manuals, and warranty status so that I can service or replace gear without searching receipts.
- **US-02** As a homeowner I want irrigation zones named and mapped to photos so that I can fix dry or wet spots without guessing which valve is running.
- **US-03** As a homeowner I want problem areas tracked with actions and results so that seasonal work stays targeted.

## Products and inventory

- **US-04** As a homeowner I want a product catalog with rates and seasons so that I mix recipes correctly.
- **US-05** As a homeowner I want inventory levels and reorder points so that I do not discover empty jugs mid-application.
- **US-06** As a homeowner I want usage from completed applications to reduce inventory so that I am not editing quantities by hand ([ADR-0002](architecture/adr/adr-0002-event-driven-product-lifecycle.md)).
- **US-07** As a homeowner I want vendor contacts tied to what I actually buy so that reorders are fast.

## Recipes and maintenance

- **US-08** As a homeowner I want spring/summer/seedling recipes saved so that backpack mixes are repeatable.
- **US-09** As a homeowner I want an annual lawn program by month so that I know what to do without redesigning the season.
- **US-10** As a homeowner I want a renovation playbook with checklists so that fall overseeding follows a proven sequence.
- **US-11** As a homeowner I want a dated lawn log so that I remember what changed after cold snaps, aeration, or controller tuning.

## Scheduling and reminders

- **US-12** As a homeowner I want a seasonal calendar linked to my program so that monthly reminders match this property.
- **US-13** As a homeowner I want reminders before fertilizer or pre-emergent windows so that I do not miss timing.
- **US-14** As a homeowner I want to skip or reschedule a task without losing history so that weather and life do not erase the record.

## Projects

- **US-15** As a homeowner I want a prioritized project backlog linked to binder pages so that drainage and wall work stay documented.
- **US-16** As a homeowner I want completed projects with lessons learned so that next year starts smarter.

## Export and trust

- **US-17** As a homeowner I want Markdown/JSON export of my records so that I own my data outside any app ([ADR-0003](architecture/adr/adr-0003-binder-records-and-export.md)).
- **US-18** As a homeowner I want unknown fields to stay unknown so that the system never invents serial numbers or measurements.

---

## Out of scope for these stories

- Marketplace checkout flows
- Multi-tenant SaaS admin
- Choosing mobile/web frameworks
