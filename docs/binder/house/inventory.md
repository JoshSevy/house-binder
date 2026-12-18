# Inventory

Use this page to record what is on the shelf and decide what to reorder. Product details live in the [Product Log](product-log.md).

## Shelf count

1. Find the matching product and formulation. Keep its existing inventory ID. If a container differs from the catalog record, confirm the match before combining quantities.
2. Enter the amount currently on hand and the date you checked it. Mark the basis **Counted** for a confirmed or measured quantity, **Estimated** for a partial-container estimate, or **Unknown** when you cannot establish the balance. Use `0` for confirmed out of stock.
3. Use the unit in the row for both the balance and threshold. One US gallon is 128 US fluid ounces, and one US quart is 32 US fluid ounces. Dry products use pounds by weight.
4. Update the status using the rules below. When recording usage, subtract the amount actually used once and keep the source application in the [lawn log](../logs/2026-lawn-log.md) for the applicable year. If you cannot reconcile a balance, mark it for a shelf check.

## Reorder rules

| Status | When to use |
|--------|-------------|
| **Check shelf** | No current quantity is available, the record needs a fresh count, or an estimate is too close to the threshold to decide. |
| **Reorder** | The current amount is at or below the threshold. Include it in the next order if the product is still needed. |
| **Stocked** | The current amount is above the threshold. |

Filter your review by the Status column. Write down an exception if an upcoming job needs more than the usual threshold or if you have stopped using an item.

## Inventory Status

The July 2026 amounts are reference figures from the previous binder snapshot. Current quantities and check dates are open for the next shelf count.

| Inventory ID | Product | Unit | On hand | Basis | Checked on | Reorder at | Status | July 2026 reference |
|--------------|---------|------|--------:|-------|------------|-----------:|--------|--------------------:|
| inv-fish-fertilizer | [Neptune’s Harvest Fish Fertilizer](product-log.md#neptunes-harvest-fish-fertilizer-2-4-1) | US fl oz | — | Unknown | — | 32 | Check shelf | 128 |
| inv-seaweed | [Neptune’s Harvest Seaweed](product-log.md#neptunes-harvest-seaweed-plant-food-0-0-1) | US fl oz | — | Unknown | — | 32 | Check shelf | 128 |
| inv-humic | [Humic Acid 12%](product-log.md#humic-acid-12) | US fl oz | — | Unknown | — | 32 | Check shelf | 128 |
| inv-yucca | [Yucca Extract](product-log.md#yucca-extract) | US fl oz | — | Unknown | — | 32 | Check shelf | 128 |
| inv-liquid-iron | [Liquid Iron](product-log.md#liquid-iron) | US fl oz | — | Unknown | — | 32 | Check shelf | 128 |
| inv-liquid-aeration | [Liquid Aeration](product-log.md#liquid-aeration) | US fl oz | — | Unknown | — | 8 | Check shelf | 32 |
| inv-speedzone | [SpeedZone](product-log.md#speedzone) | US fl oz | — | Unknown | — | 8 | Check shelf | 32 |
| inv-mesotrione | [Mesotrione](product-log.md#mesotrione) | US fl oz | — | Unknown | — | 2 | Check shelf | 4 |
| inv-tzone | [T-Zone](product-log.md#t-zone) | US fl oz | — | Unknown | — | 8 | Check shelf | 32 |
| inv-prodiamine | [Quali-Pro Prodiamine](product-log.md#quali-pro-prodiamine) | lb | — | Unknown | — | 1 | Check shelf | 5 |
| inv-kno3 | [Potassium Nitrate](product-log.md#potassium-nitrate) | lb | — | Unknown | — | 1 | Check shelf | 5 |
| inv-grass-seed | [Grass Seed](product-log.md#jonathan-green-rocky-mountain-grass-seed) | lb | — | Unknown | — | 2 | Check shelf | 7 |
| inv-devito-cs | [Atticus Devito CS](product-log.md#atticus-devito-cs) | US fl oz | — | Unknown | — | 8 | Check shelf | 32 |

The older Mesotrione entry showed 4 US fl oz with a 2 US fl oz threshold. That quantity would have been above the threshold. Its reorder status now depends on a fresh count.

## Related Binder Pages

- [Product Log](product-log.md)
- [Fertilizer Application Workflow](../lawn/playbooks/fertilizer-application.md)
- [Annual Lawn Program](../lawn/annual-lawn-program.md)
- [Vendors](vendors.md)
