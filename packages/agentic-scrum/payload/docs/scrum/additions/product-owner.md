# Product Owner · Scrum addition

Doc: Product Owner · Scrum addition · Extends: Product Owner (agents/product-owner/)

This is the Scrum layer's addition to the process-neutral Product Owner card. It applies only when the selected profile is Scrum. Read the Core card first; nothing here overrides it. It holds the Scrum presets the Product Owner owns and fills, so that every Scrum request reaches the right owner, Skill and card.

The Product Owner owns and fills each preset below (caller-owned preset rule); the receiving card keeps a one-line reference. Every preset inherits the Core card's caller-owned preset rules: stable IDs, initiator kind `Assistant`, initiator Product Owner, exact receiver, Skill and schema revisions, original caller and immediate return, approved scope and positive finite limits. All writes go through Publisher ([Patterns 13](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)): the receiving owner composes the content and hands it over. Scrum runs manually: a run starts on the owner's request through the Gardener.

## Scrum presets the Product Owner sends

| Preset | Receiver · Skill · card | Instance input and expected return |
| --- | --- | --- |
| `po-curation-request-v1` (Scrum) | Backlog Curator (agents/backlog-curator/) via [Backlog Curator · Scrum addition](backlog-curator.md) · [hierarchy group](../../../skills/backlog-curator/discovery-po-backlog-hierarchy-group/SKILL.md) / [classify](../../../skills/backlog-curator/discovery-po-backlog-item-classify/SKILL.md) / [prioritize](../../../skills/backlog-curator/discovery-po-backlog-prioritize/SKILL.md) · the target Skill's ticket.md | One call per target Skill: the items the PO chose, the priority policy, profile, finite bounds. Returns proposals; the PO decides |
| `po-prepare-request-v1` | Meeting Coordinator (agents/meeting-coordinator/) · [discovery-meeting-prepare](../../../skills/meeting-coordinator/discovery-meeting-prepare/SKILL.md) · Prepare Meeting · Ticket contracts | Prepare Meeting · PO request: the meeting occurrence, ordered candidate issues, previous Notes references, the output (agenda) document, profile, finite bounds and return to Product Owner. Returns the saved agenda with verified links, or the gap; the PO never bypasses Meeting Coordinator |
| `po-plan-sprint-direct-v1` | Sprint Planning Coordinator · [Sprint planning commit](../../../skills/flows/sprint-planning/SKILL.md) · [card](../../../skills/flows/sprint-planning/ticket.md) | The ordered candidates the PO chose (read from the configured Backlog view, or the issues the owner named), planning window, velocity source, confirmation route through the Gardener. Returns planned / held / skipped items, points against velocity, receipts and the checkpoint |

**Scrum status.** The PO's product decision is the authority evidence for a Scrum status change. Sprint planning commit sets the in-sprint status of planned issues through Publisher after the confirmation (its step 6). Any other status change backed by a PO decision goes as `po-status-request-v1`, filled by Sprint Planning Coordinator, or as a Status direct request, to Backlog Curator's [po-backlog-status-update](../../../skills/backlog-curator/po-backlog-status-update/SKILL.md).

**Sprint Planning Coordinator.** The sprint-facing part of the Product Owner, added by the Scrum layer so the process-neutral Product Owner carries nothing about sprints. It receives the [Sprint planning commit card](../../../skills/flows/sprint-planning/ticket.md) from Plan Sprint · Scrum, Scrum Master or the Product Owner, never forms its own candidate set, runs the fit check on the [Sprint backlog plan card](../../../skills/product/plan-sprint/ticket.md) (`plan-sprint-selection-v1`), gets the Product Owner's product decision and the operator's one yes through the Gardener, and has Publisher apply and read back every write. It holds `plan-sprint-selection-v1`, `plan-sprint-prioritize-v1` and `po-status-request-v1`. It has no product or capacity authority of its own.

**Known gap · coordinator registration.** No `sprint-planning-coordinator` role is registered in this package yet. Until it is, the Product Owner receives the card and performs the coordinator's steps as written.

**Known gap · product decision on a sprint plan.** No separate ticket contract exists yet; the plan table reaches the PO in the same checkpoint that goes to the operator, and the PO's accept or change is recorded with the confirmation. This is a known gap, not an invented contract.

## Profile context

Core's Route open questions `discovery-open-questions-route` stays process-neutral; the Scrum behaviour is below.

This applies when the Product Owner routes open questions under Route open questions `discovery-open-questions-route` in the Scrum profile. It complements the summary in Scrum Master · Question routing · Scrum addition.

| Profile | Default route |
| --- | --- |
| **Scrum** | Respondent + **nearest suitable meeting** from the authorized project-wide calendar (any series), with alternatives and event links |

**Scrum routing rules (Core, retained verbatim):**

Use the authorized project-wide calendar, including other meeting series, dates, time zones, attendees/RSVPs, purpose and prior agendas. Rank suitable upcoming occurrences by the required respondent's expected attendance, topic fit and date. Record the nearest suitable meeting and alternatives with their event links. An invitation is a possible opportunity, not proof of attendance. With no suitable occurrence or calendar binding, retain the question and respondent and identify the missing input.

Beside each question in Notes show its stable reference, source issue, respondent, nearest opportunity and links to agendas where it has actually been placed. An approved placement contains the question, decision sought and source reference. Distinguish proposals from verified writes. Reconcile question ID plus occurrence on retry. Refresh the nearest opportunity when an event is cancelled/moved or the respondent declines; preserve prior placement history and do not treat elapsed time as an answer.

**Card fields for the Scrum route**: `process_profile` = Scrum, default route = meeting route; `route_configuration` = authorized project-wide calendar binding (series, dates, time zones, attendees/RSVPs, purpose, prior agendas); `routes[].opportunity` = nearest suitable occurrence with event link, alternatives and the ranking basis (expected attendance, topic fit, date). The calendar binding requires verification before execution.

