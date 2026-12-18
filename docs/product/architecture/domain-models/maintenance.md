# Maintenance Domain Model

## Purpose

The Maintenance context defines plans, tasks, occurrences, and completion records for work performed on a property—fertilizer applications, renovations, inspections, and projects.

Binder seed: annual lawn program, renovation playbook, lawn log, project backlog.

## Bounded-Context Ownership

| Owns | Does not own |
|------|----------------|
| Maintenance plans and templates | Calendar delivery channels ([Scheduling](scheduling.md) / Notifications) |
| Task definitions and occurrences | Product catalog identity ([Products](products/README.md)) |
| Completion records and outcomes | Zone geometry ([Property](property.md)) |
| Links to recipes and expected product usage | Commerce / affiliates |

## Ubiquitous Language

| Term | Definition |
|------|------------|
| Maintenance Plan | A reusable program (e.g. annual lawn program) |
| Task | A unit of work that can be scheduled or executed |
| Occurrence | A specific planned or completed instance of a task |
| Recipe | A mix or procedure referenced when executing a task |
| Application | A product application occurrence with rates and conditions |
| Project | A larger body of work with backlog status and milestones |
| Completion Record | Evidence that an occurrence finished (notes, photos, quantities) |

## Business Rules

- Plans generate or guide occurrences; they are not themselves history.
- Saving an application completes its occurrence and may emit `ProductUsageProposed` for inventory review. Completion can coexist with pending stock confirmation.
- Store actual usage separately from recipe reference quantities. Zero means skipped, blank means unknown, and a named ingredient may have no catalog match.
- Keep applied date, treated area, and finished spray volume separate. The coverage measurements are optional.
- Skipped occurrences remain in history with a skip reason; they are not deleted.
- Projects can group multiple tasks without replacing the task model.
- Binder playbooks are plan templates until imported into the app.

## Conceptual Model

```mermaid
classDiagram
    class MaintenancePlan {
        +PlanId id
        +string name
        +PlanStatus status
    }
    class TaskDefinition {
        +TaskDefinitionId id
        +string title
        +string instructionsRef
    }
    class TaskOccurrence {
        +OccurrenceId id
        +datetime plannedFor
        +OccurrenceStatus status
    }
    class CompletionRecord {
        +CompletionId id
        +datetime completedAt
        +string outcome
    }
    class Application {
        +date appliedOn
        +optional treatedAreaSqFt
        +optional finishedSprayVolumeGalUs
    }
    class UsageLine {
        +optional productRef
        +string ingredientName
        +optional referenceQuantity
        +optional actualQuantity
        +Unit unit
    }
    class RecipeRef {
        +RecipeId id
    }
    class Project {
        +ProjectId id
        +Priority priority
        +ProjectStatus status
    }

    MaintenancePlan "1" --> "*" TaskDefinition
    TaskDefinition "1" --> "*" TaskOccurrence
    TaskOccurrence "1" --> "0..1" CompletionRecord
    CompletionRecord <|-- Application
    Application "1" --> "0..*" UsageLine
    TaskOccurrence --> RecipeRef
    Project --> TaskDefinition
```

## Occurrence Lifecycle

```mermaid
stateDiagram-v2
    [*] --> Planned
    Planned --> InProgress
    Planned --> Completed: log work already done
    Planned --> Skipped
    InProgress --> Completed
    InProgress --> Skipped
    Completed --> [*]
    Skipped --> [*]
```

## Domain Events

- `MaintenancePlanPublished`
- `TaskOccurrenceScheduled`
- `TaskOccurrenceStarted`
- `TaskOccurrenceCompleted`
- `TaskOccurrenceSkipped`
- `ProductUsageProposed`
- `ProjectStatusChanged`

## Relationships

- Scheduling creates/adjusts planned occurrences
- Property identifies where work happens
- Products receives usage and reservation signals
- Equipment may be required to perform a task

## Open Questions

- Whether recipes are owned here or in a shared Procedures context
- Photo requirements per completion type
- How weather holds interact with skip vs reschedule ([Scheduling](scheduling.md))

## Related Workflow

- [Fertilizer Application Forms](../../fertilizer-application-forms.md)

## Related Binder Pages

- [Annual Lawn Program](../../../binder/lawn/annual-lawn-program.md)
- [Lawn Renovation Playbook](../../../binder/lawn/playbooks/lawn-renovation.md)
- [2026 Lawn Log](../../../binder/logs/2026-lawn-log.md)
- [Project Backlog](../../../projects/backlog.md)
- [Seasonal Calendar](../../../seasonal-calendar.md)
