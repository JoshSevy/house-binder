# V0 Binder Navigation Audit

The strict MkDocs build passed. All 22 pages under Property Binder exist, contain content, and appear in the configured navigation. Home and Seasonal Calendar also build. The gaps below concern conflicting guidance, unfinished field records, and two topics that need clearer coverage.

House mechanical systems remain deferred as described on the [home page](../index.md#deliberately-deferred). The book and PropertyOps architecture are outside this pass. Optional fields such as old purchase dates can stay unknown. The GitHub issue search returned no open issues in the repository at the time of review.

## Ready to work

### Reconcile watering guidance and controller settings

The [Watering Guide](../binder/lawn/watering.md) describes a 10 + 10 minute cycle and lists a separate 3 × 7 minute schedule. [Rachio Notes](../binder/irrigation/rachio-notes.md) shows three 10-minute passes in its initial settings and two in its June tuning notes. The pages lack a dated, verified controller snapshot.

- [ ] Separate historical settings, general guidance, and the current controller schedule.
- [ ] Verify the applicable watering rules with the provider and link the official source with a checked date.
- [ ] Record the actual controller schedule with its scope and verification date, or mark it unknown pending a controller check.
- [ ] Link the watering guide to the source for the current controller settings.

### Make renovation and weed-control timing consistent

The [Seasonal Calendar](../seasonal-calendar.md) and [Annual Lawn Program](../binder/lawn/annual-lawn-program.md) list broadleaf treatment and overseeding in overlapping windows. Readers need the sequencing rule in one place.

- [ ] Align the calendar and annual program with the [Renovation Playbook](../binder/lawn/playbooks/lawn-renovation.md) and [Weed Control](../binder/lawn/weed-control.md).
- [ ] Point to the exact product label for reseeding and repeat-treatment intervals.
- [ ] Explain how to choose which work to defer when treatment and seeding cannot both fit the same window.

### Document under-deck drainage as a proposed project

[Drainage](../binder/landscaping/drainage.md) covers the shed but has no record for the under-deck drainage discussed during deck planning.

- [ ] Add an under-deck record separating reported existing conditions from the proposed route and outlet.
- [ ] Capture what still needs verification, including sump condition, elevations, outlet location, and footing conflicts.
- [ ] Link the record from the [Project Backlog](../projects/backlog.md). Label drawings and measurements by verification status.

## Requires field records

### Map irrigation zones and make the catch-can results usable

The 12 active zones have placeholder names and unknown exposure in the [Zone Map](../binder/irrigation/zone-map.md). [Catch Can Testing](../binder/irrigation/catch-can-test.md) has a procedure and blank results. [Problem Areas](../binder/lawn/problem-areas.md) lacks locations and zone links.

- [ ] Pilot one sunny or mixed-exposure zone, then repeat for the remaining active zones.
- [ ] Record the controller name, area, and exposure using existing zone IDs.
- [ ] Record the test date, runtime, measurements, application rate, and observed coverage gaps.
- [ ] Link dry and wet lawn records to verified zones when coverage is known. Keep untested zones explicitly marked.

### Reconcile inventory against shelf counts

[Inventory](../binder/house/inventory.md) identifies its balances as an older snapshot and lists a Low status beside a recorded quantity above its reorder threshold. [Product Log](../binder/house/product-log.md) holds catalog details separately.

- [ ] Verify on-hand amounts and mark balances as counted, estimated, or unknown with a date.
- [ ] Use explicit units and reconcile status with the reorder threshold or explain exceptions.
- [ ] Preserve existing inventory IDs and link catalog records where the match is confirmed.

### Record a real lawn application in the annual log

The [2026 Lawn Log](../binder/logs/2026-lawn-log.md) has a spring application entry and an empty summer section. The [Fertilizer Application Workflow](../binder/lawn/playbooks/fertilizer-application.md) provides a worked example.

- [ ] Add the next actual application, or backfill an earlier one from reliable notes, in the applicable year's log.
- [ ] Record the area, recipe, actual usage, and any confirmed stock movements. Mark unknown measurements as unknown.
- [ ] Link the workflow from the log so future entries use the same pattern.

### Complete equipment records used by recurring work

[Equipment](../binder/house/equipment.md) has a controller and backpack sprayer record. Other tools used in the binder are listed without confirmed models or maintenance references.

- [ ] Confirm the mower, spreader, and dedicated sprayers that are actually in service.
- [ ] Add stable IDs and the model, use, and manual or settings where known.
- [ ] Link each useful record from the relevant playbook and keep private identifiers out of the site.

## Existing project follow-ups

The retaining wall, shed drainage, and chokecherry pages already have planning or survey follow-ups. Keep measurements and outcomes with their existing records as the work progresses.
