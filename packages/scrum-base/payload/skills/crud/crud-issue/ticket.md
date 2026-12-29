# crud-issue · Communication Ticket

Skill: [SKILL.md](SKILL.md) · Receiver: Instance CRUD under Publisher

The card Publisher fills for one issue write. An incomplete card comes back with every gap before any write.

## Request · caller fills

| Question | Answer to give |
| --- | --- |
| What should happen? | `create`, `update`, `read` or `read-type` of one item of one type |
| Which item? | New item (with dedupe key) or the existing issue and its expected revision |
| What content? | Accepted title and body per the type row, with its digest |
| Where does it belong? | Parent `{issue, type}` or explicit none; labels and assignee or explicit none |
| Which board state? | System value; optional Flow, Status and Attention as frozen by the caller |
| What may be done, and by when? | Authority, lease, `bounds.retries` (0–3) and the return route |

## Reply · receiver fills

| Question | Answer to give |
| --- | --- |
| What happened? | The status in one sentence |
| What is ready? | Issue identity, revision and read-back |
| What is unresolved? | Gaps, mismatched parts, an uncertain write |
| Who acts next? | The caller, with the next safe step |

<details><summary><strong>Agent contract</strong></summary>

Semantic pair: `crud-issue.input.v1` / `crud-issue.output.v1`. The envelope follows Request and Callback. The fields are those `crud-issue.cjs plan` validates.

| Field | Requirement |
| --- | --- |
| `operation` | `create\|update\|read\|read-type` |
| `type` | A type-table key, or a type the target binding declares; fixed when an alias was called |
| `title`, `body`, `digest` | Required for create/update; `digest` is `sha256:` of the CRLF-normalised body |
| `system` | Required for create/update |
| `parent` | `{issue, type}` or null, per the type row's parent rule |
| `labels[]`, `assignee` | Existing labels only; explicit none allowed |
| `dedupeKey` | Create: embedded in the body as `<!-- cadence-dedupe:<key> -->` |
| `issue`, `expectedRevision` | Update; `issue` also for read |
| `flow`, `status`, `attention` | Optional, frozen by the caller; `attention` is 🔴, 🟡 or 🟢 |
| `bounds.retries` | Integer 0–3 |

| Output field | Content |
| --- | --- |
| `status` | `created\|updated\|already-matching\|read\|found\|not_found\|partial\|blocked\|failed\|uncertain` |
| `number`, `url`, `revision` | Saved identity |
| `readback` | Body, parent, labels, assignee and field values observed |
| `reset` | The automation field reset, if any |
| `gaps[]` / `mismatched[]` | From `plan` / `verify` |

</details>
