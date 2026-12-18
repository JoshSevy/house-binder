# 2026 Lawn Log

Running history for the 2026 season. Exact calendar dates were not recorded for several spring tasks; prefer ISO dates going forward.

Related: [Annual Lawn Program](../lawn/annual-lawn-program.md), [Seasonal Calendar](../../seasonal-calendar.md), [Problem Areas](../lawn/problem-areas.md).

---

## Record a fertilizer application

Copy the template into the season when the work happened. Use the log for that year. For example, a 2027 application belongs in a 2027 log. See the [Fertilizer Application Workflow](../lawn/playbooks/fertilizer-application.md) for a worked example.

1. Give the entry a unique `log-entry-…` ID and record the actual date, area, and recipe. Use `Unknown` for measurements you did not record. Link the scheduled occurrence if there is one.
2. Enter the actual quantity of each ingredient. Record the product ID where the catalog match is known, or the ingredient name if it is uncataloged. Use `0` for an ingredient you skipped. Record treated area and finished spray volume separately from ingredient amounts.
3. Save the application even if inventory review is pending. For tracked stock, confirm that the opening balance is from before the application and that the usage was not already deducted or reflected in a later shelf count. If the opening balance is unknown, count the shelf and reconcile it before posting a transaction. A count taken after the application already reflects what left the shelf.
4. For each confirmed deduction, enter a unique transaction ID, the inventory ID, the negative quantity change, and the resulting balance in the inventory row’s unit. Update the [Inventory](../house/inventory.md) balance and reorder status once. Keep pending deductions in the review notes and leave the confirmed table empty until posting. Record skipped and untracked ingredients in actual usage.

### Copyable application entry

```markdown
### YYYY-MM-DD — Fertilizer application

| Property | Value |
|----------|-------|
| Id | log-entry-YYYY-MM-DD-area-fertilizer |
| Date applied | YYYY-MM-DD or Unknown |
| Status | Completed |
| Area treated | |
| Zone IDs | Unknown |
| Recipe name / ID | |
| Occurrence ID | None |
| Treated area (sq ft) | Unknown |
| Finished spray volume (US gal) | Unknown |
| Source notes | |
| Inventory review | Pending |

#### Actual usage

| Ingredient | Product ID or Uncataloged | Actual quantity | Unit | Notes |
|------------|---------------------------|----------------:|------|-------|
| | | | | |

#### Confirmed inventory deductions

| Transaction ID | Inventory ID | Posted on | Before | Delta | After | Unit |
|----------------|--------------|-----------|-------:|------:|------:|------|
| | | | | | | |

#### Review notes

- Application observations:
- Pending stock checks or adjustments:
```

Use **Pending** while stock changes need review, **Posted** when all applicable changes are recorded, or **No deductions** when no stock movement applies. For a later correction, append a linked adjustment rather than posting the original deduction again.

---

## Spring

### Aeration

| Property | Value |
|----------|-------|
| Date | Spring 2026 (exact date unknown) |
| Status | Completed |

Notes:

- Aerated lawn
- Cold weather followed

---

### Dethatching

| Property | Value |
|----------|-------|
| Date | Spring 2026 (exact date unknown) |
| Status | Completed |

Notes:

- Removed excess thatch
- Improved seed-to-soil contact

---

### Overseeding

| Property | Value |
|----------|-------|
| Date | Spring 2026 (exact date unknown) |
| Status | Completed |

Notes:

- Applied topsoil
- Seeded bare areas
- Additional spot seeding performed later

---

### Fertilizer Applications

For a verified backfill or another spring application, use the [application template](#copyable-application-entry).

| Date | Recipe | Notes |
|------|--------|-------|
| April 2026 (exact date unknown) | Spring Blend | Initial application |

---

### Irrigation Changes

| Date | Change | Notes |
|------|--------|-------|
| June 2026 | Increased runtime | Changed from 6+6 to 10+10 after controller tuning |

---

## Summer

| Date | Event | Notes |
|------|-------|-------|
| — | No completed entries recorded | Add a verified application using the [application template](#copyable-application-entry). |

---

## Fall / Winter

Reserved for renovation follow-up, winterization, and annual review.

---

## Open Follow-ups

- [ ] Name and photograph problem areas
- [ ] Complete catch-can tests
- [ ] Capture exact dates for future applications
