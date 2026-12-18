# Property Domain Model

## Purpose

The Property context defines the physical places PropertyOps manages: households' properties, named areas, irrigation zones, and living landscape elements.

Binder seed: zone map, problem areas, drainage, retaining wall, shrubs, seasonal work scoped to this home.

## Bounded-Context Ownership

| Owns | Does not own |
|------|----------------|
| Property, Area, Zone identity and attributes | Maintenance plans and task occurrences ([Maintenance](maintenance.md)) |
| Spatial relationships (area contains zones) | Product catalog and inventory ([Products](products/README.md)) |
| Plant / lawn / tree records as place-linked features | Equipment lifecycle details (Equipment context; binder [equipment](../../../binder/house/equipment.md)) |
| Links from places to documents/photos | Notification delivery |

## Ubiquitous Language

| Term | Definition |
|------|------------|
| Property | A real-estate site under management (address / label) |
| Area | A named subdivision of a property (front yard, shed area, retaining wall) |
| Zone | An irrigation controller channel covering part of an area |
| Plant | A managed landscape plant instance or bed planting |
| Tree | A managed tree instance |
| Lawn | Turf managed as a living system on one or more areas |
| Observation | A dated note or measurement about a place or feature |
| Photo | Visual evidence linked to a place, observation, or project |

## Business Rules

- A property belongs to a household (Identity context).
- Areas nest under exactly one property.
- Zones reference a controller (equipment) and optionally an area.
- Zone numbers are unique per controller, not globally.
- Problem areas and drainage features are Areas or Observations with stable Ids (`lawn-problem-…`, `drainage-…`).
- Unknown measurements stay unknown until verified on site.

## Conceptual Model

```mermaid
classDiagram
    class Property {
        +PropertyId id
        +string name
        +Address address
    }
    class Area {
        +AreaId id
        +string name
        +AreaType type
    }
    class Zone {
        +ZoneId id
        +int channelNumber
        +HeadType headType
        +Exposure exposure
    }
    class Lawn {
        +LawnId id
        +string programRef
    }
    class Plant {
        +PlantId id
        +string species
    }
    class Observation {
        +ObservationId id
        +date observedOn
        +string notes
    }

    Property "1" --> "*" Area
    Area "1" --> "*" Zone
    Area --> Lawn
    Area --> Plant
    Area --> Observation
    Zone --> Observation
```

## Domain Events

- `PropertyRegistered`
- `AreaDefined`
- `ZoneMapped`
- `ZoneAttributesUpdated`
- `ObservationRecorded`
- `PhotoAttached`

## Relationships

- Maintenance performs work **on** Property/Area/Zone
- Scheduling may use zone/area attributes (exposure, establishment state) as inputs
- Documents store manuals and photos referenced by property entities

## Open Questions

- Multi-property UX for a single household
- How precisely to model trees vs generic plants
- GIS / sketch map vs photo-annotated zone maps for V1

## Related Binder Pages

- [Zone Map](../../../binder/irrigation/zone-map.md)
- [Problem Areas](../../../binder/lawn/problem-areas.md)
- [Drainage](../../../binder/landscaping/drainage.md)
- [Retaining Wall](../../../binder/landscaping/retaining-wall.md)
