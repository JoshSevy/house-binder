# Fertilizer Application Workflow

This playbook walks through one application of the [Summer Blend](../fertilizer-recipe.md#summer-blend), from planning to exporting the completed record. The dates, amounts, and stock balances below are illustrative. Use shelf counts and measured usage when recording a real application.

## 1. Schedule an occurrence

Use the [Annual Lawn Program](../annual-lawn-program.md) to choose a seasonal window. Create one occurrence per planned application and keep its ID if the date changes.

| Property | Value |
|----------|-------|
| Id | example-occ-lawn-summer-01 |
| Recipe Id | recipe-lawn-summer-blend |
| Area | Front Yard, established turf |
| Time zone | America/Denver |
| Cadence | Every 3 weeks during the summer window, subject to review |
| Originally planned date | 2026-07-18 |
| Rescheduled date | 2026-07-20 |
| Reschedule reason | Postponed due to heat |
| Reminder | 1 day before the scheduled date |
| Status before application | Planned |

A reminder or calendar entry is optional. If the occurrence is rescheduled, move its reminder with it. If it is skipped, record the reason and omit the application and inventory entries.

## 2. Record what you actually used

Check each product label and verify the amount on hand before mixing. Record the treated area and finished spray volume separately from the recipe basis so you can compare coverage between runs.

| Property | Value |
|----------|-------|
| Id | example-log-entry-lawn-summer-01 |
| Occurrence Id | example-occ-lawn-summer-01 |
| Date | 2026-07-20 |
| Status | Completed |
| Recipe Id | recipe-lawn-summer-blend |
| Area | Front Yard, established turf |
| Treated area | Unknown |
| Finished spray volume | Unknown |

In this example, the amount of fish fertilizer measured was lower than planned, and iron was omitted. The planned column records a recipe reference batch for comparison. It does not specify a dose for the area.

| Ingredient | Product ID | Planned | Actual | Unit |
|------------|------------|--------:|-------:|------|
| Fish fertilizer | product-neptunes-fish-2-4-1 | 6 | 5 | US fl oz |
| Seaweed | product-neptunes-seaweed-0-0-1 | 5 | 5 | US fl oz |
| Humic acid | product-humic-acid-12 | 4 | 4 | US fl oz |
| Liquid iron | product-liquid-iron | 2 | 0 | US fl oz |
| Yucca extract | product-yucca-extract | 2 | 2 | US fl oz |
| Liquid aeration | product-liquid-aeration | 3 | 3 | US fl oz |
| Molasses | Uncataloged | 1 | 1 | US tbsp |

For a live run, use the [copyable application entry](../../logs/2026-lawn-log.md#copyable-application-entry) in the applicable year's log, then mark the occurrence complete. Record unknown measurements as unknown.

## 3. Post inventory usage

Check for an existing transaction with the same application ID and inventory item ID. Post one deduction per tracked ingredient with confirmed usage, then update the [Inventory](../../house/inventory.md) snapshot from the resulting balances. Keep the transaction IDs with the application record so reviewing or exporting it again leaves the balances intact.

| Transaction ID | Inventory item ID | Before | Delta | After | Unit |
|----------------|-------------------|-------:|------:|------:|------|
| example-inv-txn-summer-01-fish | inv-fish-fertilizer | 128 | -5 | 123 | US fl oz |
| example-inv-txn-summer-01-seaweed | inv-seaweed | 128 | -5 | 123 | US fl oz |
| example-inv-txn-summer-01-humic | inv-humic | 128 | -4 | 124 | US fl oz |
| example-inv-txn-summer-01-yucca | inv-yucca | 128 | -2 | 126 | US fl oz |
| example-inv-txn-summer-01-aeration | inv-liquid-aeration | 32 | -3 | 29 | US fl oz |

One US gallon equals 128 US fluid ounces. Iron usage was zero, and molasses has no inventory item in the binder. Keep both in the application record. If you find a mistake after posting, append a linked correction and recalculate the snapshot. If a deduction exceeds the recorded balance, check the shelf count and record any adjustment before posting it.

## 4. Export the completed record

Use the stable IDs and nulls for unknown measurements as described in [ADR-0003](../../../product/architecture/adr/adr-0003-binder-records-and-export.md). This is a manually derived JSON example. It includes the occurrence, the completed application, and the posted stock movements.

```json
{
  "example": true,
  "occurrence": {
    "id": "example-occ-lawn-summer-01",
    "recipeId": "recipe-lawn-summer-blend",
    "plannedDate": "2026-07-18",
    "rescheduledDate": "2026-07-20",
    "rescheduleReason": "Postponed due to heat",
    "timeZone": "America/Denver",
    "cadenceDays": 21,
    "reminderLeadDays": 1,
    "status": "completed"
  },
  "application": {
    "id": "example-log-entry-lawn-summer-01",
    "occurrenceId": "example-occ-lawn-summer-01",
    "recipeId": "recipe-lawn-summer-blend",
    "date": "2026-07-20",
    "status": "completed",
    "area": "Front Yard, established turf",
    "treatedAreaSqFt": null,
    "finishedSprayVolumeGalUs": null,
    "usage": [
      {"productId": "product-neptunes-fish-2-4-1", "planned": 6, "actual": 5, "unit": "fl_oz_us"},
      {"productId": "product-neptunes-seaweed-0-0-1", "planned": 5, "actual": 5, "unit": "fl_oz_us"},
      {"productId": "product-humic-acid-12", "planned": 4, "actual": 4, "unit": "fl_oz_us"},
      {"productId": "product-liquid-iron", "planned": 2, "actual": 0, "unit": "fl_oz_us"},
      {"productId": "product-yucca-extract", "planned": 2, "actual": 2, "unit": "fl_oz_us"},
      {"productId": "product-liquid-aeration", "planned": 3, "actual": 3, "unit": "fl_oz_us"},
      {"productId": null, "name": "Molasses", "planned": 1, "actual": 1, "unit": "tbsp_us"}
    ]
  },
  "inventoryTransactions": [
    {
      "id": "example-inv-txn-summer-01-fish",
      "inventoryItemId": "inv-fish-fertilizer",
      "applicationId": "example-log-entry-lawn-summer-01",
      "delta": -5,
      "unit": "fl_oz_us"
    },
    {
      "id": "example-inv-txn-summer-01-seaweed",
      "inventoryItemId": "inv-seaweed",
      "applicationId": "example-log-entry-lawn-summer-01",
      "delta": -5,
      "unit": "fl_oz_us"
    },
    {
      "id": "example-inv-txn-summer-01-humic",
      "inventoryItemId": "inv-humic",
      "applicationId": "example-log-entry-lawn-summer-01",
      "delta": -4,
      "unit": "fl_oz_us"
    },
    {
      "id": "example-inv-txn-summer-01-yucca",
      "inventoryItemId": "inv-yucca",
      "applicationId": "example-log-entry-lawn-summer-01",
      "delta": -2,
      "unit": "fl_oz_us"
    },
    {
      "id": "example-inv-txn-summer-01-aeration",
      "inventoryItemId": "inv-liquid-aeration",
      "applicationId": "example-log-entry-lawn-summer-01",
      "delta": -3,
      "unit": "fl_oz_us"
    }
  ]
}
```

When exporting a live record, save the JSON using the application ID as the filename. Check that the application points to the original occurrence, each deduction matches actual usage, and zero or unknown usage produces no stock movement.
