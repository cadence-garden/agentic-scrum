# Scrum sprint layer policy

Apply this layer on top of the sprint-free
[Scrum Base policy](cadence-resource:@cadence-garden/agentic-scrum/scrum-base:docs/scrum/policy.md).
Core defines delivery admission abstractly; in Scrum, **admission is sprint
commitment**. Where core says "admitted", read "committed to the current sprint".

## Lifecycle and admission
The standard lifecycle is research/discovery, backlog refinement, **sprint
commitment**, implementation, change review, QA and completion. Backlog stage 4 is
**Sprint planning**: Sprint Planning Coordinator, on the Product Owner's candidates, pulls `ready for dev` stories into the sprint
through the [planning flow](../../../skills/flows/sprint-planning/SKILL.md) and
[ceremony](../process/ceremonies/sprint-planning.md); human gate G5 is the team's
agreement on sprint scope. `process/ready-for-planning` marks readiness for sprint
selection and is removed when the issue is admitted to a sprint.

## Sprint statuses and permissions
The workspace status `in sprint` (project status **Sprint Backlog**, committed to the
current sprint) sits between `ready for dev` and `in dev`:
`ready for dev` → `in sprint` → `in dev` → `open pr` → `ready for qa`.

| Work item | From | To | Who |
|---|---|---|---|
| User Story | `ready for dev` | `in sprint` | Sprint Planning Coordinator via `plan-sprint-scrum`, after the Product Owner's product decision and the operator's yes; written by Publisher |
| User Story | `ready for dev` | `ready for dev` | PO Assistant (sprint defer) |
| Bug | unset or `to do` | `in sprint` | Sprint Planning Coordinator via sprint planning, after confirmation; written by Publisher |
| Chore | unset, `to do` or `ready for dev` | `in sprint` | Sprint Planning Coordinator via sprint planning, after confirmation; written by Publisher |
| User Story | `in sprint` | `in dev` | Human by default; Senior Dev only on an explicit targeted request |

Senior Dev and QA Assistant cannot set `in sprint`. The deployment's in-sprint status
name applies. Machine-readable layer:
[sprint policy schema](../../../schemas/scrum-sprint-policy.schema.yaml).

## Engineering selection
Technical Breakdown and Ship select **current-sprint** issues (configured iteration)
assigned to the confirmed current user; the core
[engineering policy](cadence-resource:@cadence-garden/agentic-scrum/scrum-base:docs/scrum/tasks/engineering.md)
otherwise applies unchanged. No sprint state substitutes for dependency completion
or required review.

## Readiness and done
Story Ready additionally requires the story to fit within one sprint (split if not)
and team acknowledgment at sprint commit. Tasks complete within the sprint.

## Events and roles
The team owns sprint commitment. A Scrum Master facilitates selected ceremonies and
identifies impediments without taking over product or implementation decisions.
Backlog refinement typically runs mid-sprint and between sprints. Sprint events:
[sprint planning](../process/ceremonies/sprint-planning.md),
[daily scrum](../process/ceremonies/daily-scrum.md),
[sprint review](../process/ceremonies/sprint-review.md) (validation 4.3, end of
sprint) and [sprint retrospective](../process/ceremonies/sprint-retrospective.md)
(validation 4.4, Scrum Master Assistant). See the
[ceremony index](../process/ceremonies/ceremony-definition.md).
