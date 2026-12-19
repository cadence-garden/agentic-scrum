# Scrum Gardener: Intake routes

## Trigger and prerequisites

Operations: `issue.intake`.
Loaded with the issue-intake module; the item state has been read.

## Behavior

Take the first row whose state matches. Each Route names the Scrum Flow whose entry the item meets; the Owner is that Flow's entry role.

| Item state | Route | Owner |
|---|---|---|
| Delivery item (story, bug, chore) assigned to the user, current Sprint, Status `Sprint Backlog`, exactly one linked `Dev:` Task, no gate label | `implement-stories-scrum` with the item named | `senior-developer` |
| Same, already `In Progress` with that Flow's saved checkpoint | `implement-stories-scrum` with the item named; it resumes | `senior-developer` |
| Same, at another status, and nothing else is missing (no unanswered open questions; a bug has its investigation) | `implement-stories-scrum`, likely: only the status is missing | `senior-developer` |
| Delivery item assigned to the user, current Sprint, Status `Sprint Backlog`, no `Dev:` Task yet, no gate label | `break-down-stories-scrum` with the item named | `senior-developer` |
| Open backlog item (not a Spike) with `process/ready-for-refinement` and no `process/needs-attention` | `refine-backlog-scrum` with the issue named | `refinement-coordinator` |
| Spike at Status `In Progress`, no `process/needs-attention`, no accepted Resolution | `refine-spikes-scrum` with the Spike named | `spike-coordinator` |
| Spike labelled `process/ready-for-refinement` that is not `In Progress` yet | `refine-spikes-scrum`, likely: one question whether the Spike is approved (to Product Owner, where the project has recorded otherwise for this gate) | `spike-coordinator` |
| Spike in the promotion entry state | `promote-spikes` (Core Flow; Scrum has no variant), likely: it needs the plan with its human approval (Product Owner's, where the project has recorded otherwise for this gate) | `backlog-curator` |
| `process/needs-attention` with unanswered open questions | `answer-questions-scrum` with the issue named; it runs with the user | `refinement-coordinator` |
| A bug with no Dev investigation comment yet | none: offer the Senior Developer Skill `delivery-dev-bug-investigate` (`trigger: named-bug`); it runs only on request | `senior-developer` |
| Ready for QA | none: QA verification is manual in Scrum; name the item for the owner | none |
| Closed or Done | none: summarize what happened and where it landed | none |
| Anything else | none: summarize the state and the two or three nearest Flows | none |

## Result and recovery

The matched row: Flow and its entry owner, or the reason nothing is routed.

## Checks

- Positive: a current-Sprint Story at `Sprint Backlog` with no `Dev:` Task routes `break-down-stories-scrum` to `senior-developer` with the item named
- Exclusion: no row routes a non-Flow Skill as its Flow; a Spike labelled ready-for-refinement at Todo routes only "likely" with one approval question (to Product Owner, where the project has recorded otherwise for this gate)
