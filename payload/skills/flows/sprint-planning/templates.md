# Plan the next sprint — templates

## Plan table

Shown once, on the same checkpoint, to the Product Owner for the product decision and to the operator through the Gardener; nothing is written before the Product Owner's accept and the operator's yes.

```markdown
**Sprint plan — {next sprint title}** ({start} – {end}){ · to be created on apply}

Velocity: **{n} SP** — {project metric {source} | median of {sprints with their points}}{, overridden by the operator to {m}}
Already in the sprint: {k} SP ({count} issues) · Remaining capacity: **{r} SP**

Each planned issue gets status **{in-sprint status}** and assignee **{assignee, added | unchanged}**; `process/ready-for-planning` is removed.

| # | Issue | Type | SP | Running total | Note |
|---|-------|------|----|---------------|------|
| 1 | [#{n} {title}]({url}) | Story | 3 | 3 | |
| 2 | [#{n} {title}]({url}) | Bug | — | 3 | no points; taken in order |
| 3 | [#{n} {title}]({url}) | Chore | — | 3 | prerequisite of #{n} |

**To complete from an interrupted plan** (already in the sprint, points counted above; only these writes):
- [#{n} {title}]({url}): {set status | add assignee | remove ready-for-planning}
- or: none

Stopped at: [#{n} {title}]({url}) ({sp} SP does not fit the {left} SP left) · Unused: **{u} SP**

**Held — open questions** (one question card each, no label, stays in the backlog)
- [#{n} {title}]({url}): {count} open questions{ · cards {request_id}, …}

**Skipped**
- [#{n} {title}]({url}): {already needs attention | no Story Points | {type} is not plannable | prerequisite #{n} not ready | unreadable dependencies}

**Current sprint leftovers** (reported, not moved): {list or none}

Product Owner: accept, or change the plan's priorities (the plan is then shown again).

Apply this plan? It completes the listed missing writes on the interrupted items, sets the sprint, status and assignee and removes ready-for-planning on the planned issues, and files one question card per open question on the held ones.
```

## Question cards comment

Only under the profile's `questions_comment: render` (the default `none` writes none). Written through Publisher on a held issue; it renders exactly the filed cards'
`request_id`s and is never the question source. No label is added.

```markdown
**Not planned yet — question cards**
- {request_id}
- …
```
