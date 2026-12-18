# Fertilizer Application Forms

These sketches follow the illustrative Summer Blend run in the [Fertilizer Application Playbook](../binder/lawn/playbooks/fertilizer-application.md).

[Try the Summer Blend prototype](prototypes/summer-blend.html) to schedule an application, log usage, review deductions, and export sample JSON.

## 1. Schedule an application

```text
Schedule application

Recipe          [ Summer Blend                  ▼ ]
Area            [ Front Yard, established turf ▼ ]
First date      [ Jul 18, 2026                    ]
Time zone         America/Denver
Repeat          [ Every 3 weeks                 ▼ ]
Seasonal end    [ Choose last eligible date       ]
Reminder        [ 1 day before                  ▼ ]
Reminder time   [ Choose local time               ]

[ Save schedule ]
```

Recipe, area, and first date are required. Seasonal repeat needs an end date. Reminders are optional. When rescheduling, show the original date and ask for a new date and reason. Moving this occurrence to July 20 due to heat moves its reminder from July 17 to July 19. [Scheduling model](architecture/domain-models/scheduling.md)

## 2. Log actual usage

```text
Log Summer Blend usage

Area                       Front Yard, established turf
Scheduled                  Jul 20, 2026
Applied on               [ Jul 20, 2026 ]
Treated area (sq ft)     [              ] Optional
Finished spray (US gal)  [              ] Optional

Ingredient        Recipe reference    Actual
Fish fertilizer   6 US fl oz          [ 5 ] US fl oz
Seaweed           5 US fl oz          [ 5 ] US fl oz
Humic acid        4 US fl oz          [ 4 ] US fl oz
Liquid iron       2 US fl oz          [ 0 ] US fl oz
Yucca extract     2 US fl oz          [ 2 ] US fl oz
Liquid aeration   3 US fl oz          [ 3 ] US fl oz
Molasses          1 US tbsp           [ 1 ] US tbsp

[ Add ingredient ]   [ Save application and review stock ]
```

Actual quantity fields start blank. A blank saves as unknown. Zero records a skipped ingredient. Require an explicit unit for entered quantities and allow free-text ingredients. Saving completes the occurrence and opens inventory review. [Maintenance model](architecture/domain-models/maintenance.md)

## 3. Confirm inventory deductions

```text
Review inventory deductions
Summer Blend · Front Yard · Jul 20, 2026

Tracked item      On hand   Deduct   After   Unit
Fish fertilizer       128        5     123   US fl oz
Seaweed               128        5     123   US fl oz
Humic acid            128        4     124   US fl oz
Yucca extract         128        2     126   US fl oz
Liquid aeration        32        3      29   US fl oz

Liquid iron     Skipped (0 used)
Molasses        Recorded in application (untracked)

[ Edit usage ]   [ Review later ]   [ Confirm 5 deductions ]
```

**Review later** keeps the application complete and stock deductions pending. **Edit usage** returns to the application and refreshes the review. If stock changes, show the new balance and ask for confirmation again. If stock is insufficient, flag the affected row and let the user correct the count or the usage. [Inventory model](architecture/domain-models/products/inventory.md)

Once confirmed, show the posted transactions and offer **Export JSON**. The export includes the occurrence, saved application, and accepted transactions. A repeated confirmation shows the original postings, and exporting leaves balances unchanged. [Worked JSON example](../binder/lawn/playbooks/fertilizer-application.md#4-export-the-completed-record)
