# Units of Measure (Shared)

## Purpose

Define quantity, concentration, rate, area, and conversion rules so recipes, inventory, and applications stay consistent across contexts.

## Ubiquitous Language

| Term | Definition |
|------|------------|
| UnitOfMeasure | Named unit (oz, gal, lb, sq ft, minute) |
| Quantity | Numeric amount plus unit |
| Concentration | Amount of active or product per mix volume |
| Rate | Application amount per area or per mix |
| Conversion | Declared relationship between units |

## Business Rules

- Inventory transactions record quantity **and** unit; silent unit changes are forbidden.
- Recipe lines use explicit units; converters must be declared (e.g. oz ↔ gal only via 128 oz = 1 gal).
- Area rates (per 1,000 sq ft) require a property/area measurement or an explicit assumption documented on the occurrence.
- Mixing “per 1 gallon concentrate” is a recipe basis, not an inventory unit of the finished spray.
- Prefer US customary units in the binder today; SI may be added with explicit conversions later.

## Common Units in This Binder

| Dimension | Units in use |
|-----------|----------------|
| Volume | oz, qt, gal |
| Mass | lb, oz (mass) — disambiguate in UI |
| Area | sq ft, 1,000 sq ft basis |
| Time | minute, hour (irrigation run/soak) |
| Count | each, tip count |

## Conceptual Model

```mermaid
classDiagram
    class Quantity {
        +decimal amount
        +UnitOfMeasure unit
    }
    class UnitOfMeasure {
        +string code
        +Dimension dimension
    }
    class Conversion {
        +UnitOfMeasure from
        +UnitOfMeasure to
        +decimal factor
    }
```

## Open Questions

- Canonical mass ounce vs fluid ounce modeling
- Property area measurement capture workflow
- Label-rate parsers for purchased products

## Related Binder

- [Fertilizer Recipe](../../../../binder/lawn/fertilizer-recipe.md)
- [Inventory](../../../../binder/house/inventory.md)
- [Catch Can Test](../../../../binder/irrigation/catch-can-test.md) (depth / precipitation rate)
