# Lawn Problem Areas

Track persistent turf problems separately from the seasonal log so irrigation, soil, and renovation work stay targeted.

Related: [2026 Lawn Log](../logs/2026-lawn-log.md), [Zone Map](../irrigation/zone-map.md), [Catch Can Test](../irrigation/catch-can-test.md), [Lawn Renovation Playbook](playbooks/lawn-renovation.md).

---

## Area 1 — Sunny Dry Spot

| Property | Value |
|----------|-------|
| Id | lawn-problem-sunny-dry |
| Location | unknown — label on site map / photo |
| Exposure | Full sun (assumed) |
| Status | Open |
| Linked Zones | unknown — assign after zone walk |

### Symptoms

- Dries quickly
- Poor germination

### Potential Causes

- Irrigation coverage gap or low precipitation rate
- Compacted or poor soil
- Heat / drought stress on thin turf

### Actions Taken

| Date | Action | Result |
|------|--------|--------|
| Spring 2026 | Overseeding / topsoil as part of renovation | Partial; exact spot outcome unknown |
| June 2026 | Increased cycle-and-soak to 10+10 on controller | Broader irrigation change; spot-specific result unknown |

### Next Actions

- [ ] Photograph and mark location
- [ ] Map to irrigation zone number
- [ ] Run catch-can test on that zone
- [ ] Decide soil amendment vs head adjustment vs both

### Results

unknown until next evaluation after catch-can testing

---

## Area 2 — Shaded Wet Area

| Property | Value |
|----------|-------|
| Id | lawn-problem-shaded-wet |
| Location | unknown — label on site map / photo |
| Exposure | Shade (assumed) |
| Status | Open |
| Linked Zones | unknown — assign after zone walk |

### Symptoms

- Spongy grass
- Slow drying

### Potential Causes

- Excess shade
- Overwatering for shade conditions
- Poor surface drainage

### Actions Taken

| Date | Action | Result |
|------|--------|--------|
| — | None recorded specifically for this spot | — |

### Next Actions

- [ ] Photograph and mark location
- [ ] Map to irrigation zone; reduce runtime if shade turf shares a sunny-zone schedule
- [ ] Check for drainage contribution ([Drainage](../landscaping/drainage.md))
- [ ] Consider shade-tolerant seed in fall if thin

### Results

unknown

---

## How to Add a New Problem Area

1. Give it a stable `Id` (`lawn-problem-…`)
2. Record location with a photo reference
3. Link each verified zone ID to its section in [Catch Can Testing](../irrigation/catch-can-test.md). Record which part of the spot it serves and keep the zone unknown until verified.
4. Log actions with dates
5. Close or demote when symptoms resolve for a full season
