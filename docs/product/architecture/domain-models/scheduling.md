# Scheduling and Notifications Domain Model

## Purpose

Scheduling owns **when** maintenance work should happen. Notification delivery is a separate adapter concern: channels deliver messages but do not own plans or occurrence truth.

Binder seed: seasonal calendar, annual program month table, Rachio schedule policy notes.

## Bounded-Context Ownership

| Owns | Does not own |
|------|----------------|
| Recurrence rules and triggers | Task definitions and completion semantics ([Maintenance](maintenance.md)) |
| Generated planned occurrence times | Product inventory balances ([Products](products/README.md)) |
| Reschedule / defer policies | Email/SMS/push provider specifics |
| User notification preferences (policy) | Calendar provider data models |

## Ubiquitous Language

| Term | Definition |
|------|------------|
| Schedule | A set of rules that produces planned occurrences |
| Trigger | What causes generation (calendar, seasonal, weather, sensor, manual) |
| Occurrence Window | Allowed time range for performing work |
| Reschedule | Move an occurrence without losing history |
| Skip | Cancel a specific occurrence with reason |
| Notification Policy | Whether/when to remind for an occurrence |
| Delivery Channel | Email, SMS, push, or external calendar adapter |

## Business Rules

- Scheduling generates or updates Maintenance `TaskOccurrence` records. Maintenance owns completion.
- A seasonal recurring rule records the first date, interval, seasonal bounds, and property time zone.
- Rescheduling keeps the occurrence ID and original date. Record the new date and reason, and move that occurrence's reminder. The recurrence rule stays in place when a single occurrence moves.
- Skipping preserves occurrence history and cancels its pending reminders.
- External calendars are projections/adapters, not sources of truth for maintenance history.
- Weather-based recommendations require user approval before changing plans (architecture backlog).
- Quiet hours and channel preferences belong to notification policy, not to Maintenance.
- Establishment modes (e.g. Rachio manual schedules during seeding) are property/maintenance constraints that Scheduling must respect when suggesting automation.

## Conceptual Model

```mermaid
flowchart LR
    triggers[Triggers]
    schedule[ScheduleRules]
    occurrences[TaskOccurrences]
    policy[NotificationPolicy]
    channels[DeliveryAdapters]

    triggers --> schedule
    schedule --> occurrences
    occurrences --> policy
    policy --> channels
```

```mermaid
classDiagram
    class ScheduleRule {
        +RuleId id
        +TriggerType trigger
        +string cronOrSeason
        +date startsOn
        +optional endsOn
        +string timeZone
    }
    class TriggerType {
        <<enumeration>>
        Calendar
        Seasonal
        Weather
        Sensor
        Manual
    }
    class NotificationPolicy {
        +PolicyId id
        +leadTime
        +optional localDeliveryTime
        +channels
    }
    class DeliveryRequest {
        +DeliveryId id
        +Channel channel
        +DeliveryStatus status
    }

    ScheduleRule --> TriggerType
    ScheduleRule --> NotificationPolicy
    NotificationPolicy --> DeliveryRequest
```

## Domain Events

- `ScheduleRuleDefined`
- `OccurrencesGenerated`
- `OccurrenceRescheduled`
- `NotificationRequested`
- `NotificationDelivered`
- `NotificationFailed`

## Relationships

- Maintenance owns occurrence lifecycle after generation
- Property/zone attributes may inform seasonal and weather triggers
- Inventory checks for upcoming work are cross-context queries (Products), not owned here

## Open Questions

- Time zone and daylight-saving handling for reminders
- Multi-channel digest vs per-task notifications for V2
- How irrigation controller schedules sync with PropertyOps schedules without dual ownership

## Related Workflow

- [Fertilizer Application Forms](../../fertilizer-application-forms.md)

## Related Binder Pages

- [Seasonal Calendar](../../../seasonal-calendar.md)
- [Annual Lawn Program](../../../binder/lawn/annual-lawn-program.md)
- [Rachio Notes](../../../binder/irrigation/rachio-notes.md)
