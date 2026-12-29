Doc: Meeting Coordinator · Scrum addition · Extends: Meeting Coordinator (agents/meeting-coordinator/)

# Meeting Coordinator · Scrum addition

Applies only when the selected profile is Scrum. Read the Core Meeting Coordinator card first; nothing here overrides it. This addition is what the Core hook module `meeting-coordinator.profile-meeting-preparation` (agents/meeting-coordinator/modules/profile-meeting-preparation.md, operation `meeting-coordinator.prepare.requested`) looks for: the meeting-preparation Skill, its card, its caller presets and the agenda save site. It also holds the Scrum classification preset used inside the Notes chain.

Every write goes through Publisher ([Patterns 13](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)); the Meeting Coordinator composes the content.

## Meeting preparation declaration

| Hook field | Scrum value |
| --- | --- |
| Operation | `meeting-coordinator.prepare.requested` |
| Skill | `discovery-meeting-prepare` at [skills/meeting-coordinator/discovery-meeting-prepare/](../../../skills/meeting-coordinator/discovery-meeting-prepare/SKILL.md) |
| Card | Prepare Meeting · Ticket contracts ([ticket.md](../../../skills/meeting-coordinator/discovery-meeting-prepare/ticket.md)) |
| Research presets | `prepare-backlog-v1` (Backlog Researcher → `discovery-po-meeting-prepare-backlog-research`, card Prepare backlog research · Ticket contracts) and `prepare-history-v1` (Meeting History Researcher → `discovery-po-meeting-prepare-history-research`, card Prepare history research · Ticket contracts), both held on the Core card Meeting Coordinator under its research caller presets; the researchers receive the caller's candidates and Notes chain and do not re-select |
| Agenda save site | `prepare.document`: Publisher → document persistence `document-persist` with its card, preset `prepare-document-persist-v1` below |
| Declared result | One saved agenda with verified links and preserved human edits, or the exact gap, returned to the immediate caller |
| Profile routing | Scrum binds meeting occurrences from the configured calendar (`discovery-open-questions-route`) |

The save site belongs to this addition; it sits outside the Core Notes chain and adds no calls there. Preparation never chains transcript import or Notes.

## Who asks it for work (Scrum)

| Caller | Sends |
| --- | --- |
| Flow [Prepare Meeting](../../../skills/flows/prepare-meeting/SKILL.md) | One meeting occurrence to prepare on card Prepare Meeting · Ticket contracts, preset `prepare-meeting.flow.169.entry.v1` (held by the Flow) |
| Product Owner | The same card on `po-prepare-request-v1` |
| A person's one-time request | Received by an Assistant, which becomes the initiator |

## Owned Skills (Scrum)

| Case | Skill | Ticket | What it does | Invoked by |
| --- | --- | --- | --- | --- |
| Meeting preparation | [discovery-meeting-prepare](../../../skills/meeting-coordinator/discovery-meeting-prepare/SKILL.md) | Prepare Meeting · Ticket contracts | Saves one requested agenda with verified links from backlog and same-context history research | Flow Prepare Meeting; this Assistant directly; Product Owner; a manual one-time request. Outside the Summarize Transcripts chain |

## Semantic operation route (Scrum)

| Operation | Contracts | Boundary and result |
| --- | --- | --- |
| `meeting-coordinator.prepare.requested` | `discovery-meeting-prepare`, `discovery-po-meeting-prepare-backlog-research`, `discovery-po-meeting-prepare-history-research` | Select only the backlog and same-context history research the card needs. Save one requested agenda with verified links and preserved human edits. Scrum uses configured calendar occurrences. |

## Caller-owned presets (Scrum)

### Prepare Meeting · direct request

**Incoming from the Product Owner** · `po-prepare-request-v1`: held and filled by the Product Owner in its Scrum addition (Product Owner · Scrum addition); this Assistant validates the card it receives.

For its own direct request this Assistant uses card Prepare Meeting · Ticket contracts with initiator kind `Assistant`, initiator Meeting Coordinator, target `discovery-meeting-prepare` and receiver Meeting Coordinator. It supplies the meeting context and occurrence, audience, selected profile, strategy with its limits, authorized backlog and previous-Notes scope, output identity and current revision, finite bounds and the immediate return destination, and attaches the occurrence, ordered candidate issues, previous Notes references and output document before running `discovery-meeting-prepare`. Research uses `prepare-backlog-v1` and `prepare-history-v1`; the agenda save uses `prepare-document-persist-v1`.

| Preset | Receiver and contract | Instance input and expected return |
| --- | --- | --- |
| `prepare-document-persist-v1` | Publisher runs document persistence `document-persist` with its card | During `discovery-meeting-prepare` step 6 at `prepare.document`: the accepted agenda and digest, output identity and expected revision (or verified absence), reconciled human edits, authority, lease and bounds. Returns the saved reference, revision and readback, or the exact save failure with the draft kept. |

### Notes classification · Scrum

Selected only while Meeting Coordinator runs the Notes chain in Scrum and a proposed action needs classification. Backlog Curator · Scrum addition keeps a one-line reference (caller-owned preset rule).

| Preset | Receiver and contract | Instance input and expected return |
| --- | --- | --- |
| `notes-classification-scrum-v1` | Backlog Curator runs `discovery-po-backlog-item-classify` with its card | The exact proposed action and source revision, the frozen Scrum profile, taxonomy policy, scope, finite bounds and a callback to the Notes checkpoint; no automatic Bug and no creation. Returns the classification OUT with evidence. |

