---
name: discovery-open-questions-route
description: Recommend, for each open question a caller delivers, the evidenced area owner who can answer it and the route the selected process profile allows, or return the ownership gap. Routes only; never answers or assigns.
---

Owner: Question Router

# Route open questions

## Purpose

Questions should reach the person or domain owner who can actually settle them,
instead of waiting or being answered by guesswork. This Skill takes the questions
a caller already chose and, for each one, recommends a respondent and a route. It
does one job: routing. It does not answer, does not assign, does not pick which
questions matter and does not run follow-up actions.

Executor: [Question Router](../../../agents/question-router/core.md)
Card: [ticket.md](ticket.md)

## Who calls it

| Caller | Preset (owned by the caller) | When |
| --- | --- | --- |
| Product Owner | `po-question-route-direct-v1` | Questions from its own decisions and Skills (for example meeting Notes or Spike synthesis), or a manual request the Gardener passed to it |
| Refinement Coordinator | `questions-respondent-route-v1` | While running Answer Questions, for a question with no evidenced respondent or opportunity yet |

A manual request is never a third caller: the owner asks the Gardener, the Gardener
hands it to the Product Owner, and the Product Owner becomes the initiator with the
request kept as `provenance`. No Flow calls this Skill directly. Roles that apply its
rules as policy (meeting and Spike coordination) reach it through these two callers.

## IN

One filled card ([ticket.md](ticket.md)) plus the questions it names.

| Field | Required | Meaning |
| --- | --- | --- |
| `question_set` | yes | One or more questions, each with a stable reference, the source passage, the source issue and linked issues |
| `process_profile` | yes | The installed profile and its binding revision; it decides the default route, never which questions are routed |
| `return_destination` | yes | The immediate caller, callback correlation and the continuation it allows |
| `provenance` | yes | Initiator kind `Assistant` and its reference; for a manual request, the owner's request as relayed |
| `information_needed` | yes | Per question: what has to be answered and which domains it touches |
| `route_configuration` | yes | The routes the profile declares, with their bindings |
| `known_facts` | yes, may be empty | Facts already established and the current ownership evidence |
| `placement_authority` | no | Agenda or Notes destinations where a placement is allowed; absent means route only |
| `checkpoint_ref` | no | Earlier checkpoint for a retry |

The card also carries the inherited request envelope: Request ID, upstream ID,
caller and target revisions, a finite budget and an attempt cap.

## Steps

```mermaid
flowchart TD
  A["Card + questions"] --> B{"Card complete?"}
  B -->|"no"| B1["Return unexecuted:<br/>Request ID + missing fields"]
  B -->|"yes"| C["Integrity check per question"]
  C -->|"bad item"| C1["invalid_input:reason<br/>(others continue)"]
  C -->|"ok"| D["Find the owner of each<br/>affected domain"]
  D -->|"none or conflicting"| G["gap: question stays open"]
  D -->|"evidenced"| E{"Route declared<br/>by the profile"}
  E -->|"domain route (default)"| F1["Domain owner, Product Owner<br/>or Gardener route"]
  E -->|"meeting route, if declared"| F2["Nearest suitable occurrence<br/>+ alternatives"]
  F1 --> H["Optional placement<br/>via Publisher"]
  F2 --> H
  G --> R["Return routes[] to the caller"]
  H --> R
```

1. **Check the card.** Every required field is present and bounded. If not, return
   the card unexecuted with the Request ID and the missing field names; nothing else
   happens.
2. **Check each question's integrity, and only that.** It has a stable reference and
   a readable source, it is not a duplicate within the set, and the profile is an
   installed one. A failing question comes back untouched as
   `invalid_input:<reason>`; the others go on. The caller's selection and order are
   kept as delivered.
3. **Find the owner.** For every affected domain, look up the ownership map and any
   attributable source decision. Name the accountable human, domain Product Owner or
   Gardener and say what each of them can answer. A person is named by their
   looked-up tracker handle; a role may guide routing internally but is never
   printed next to the person. When nobody is evidenced, or the
   evidence disagrees, record a gap and keep the question open.
4. **Pick the route the profile declares.**
   - *Domain route* (the process-neutral default): state the information needed, the
     affected domains, the known facts and the evidenced owner route. No meeting or
     calendar is needed, and missing calendar access is not a gap here.
   - *Meeting route*, only when the selected profile declares it: from the authorized
     project-wide calendar, rank upcoming occurrences by the respondent's expected
     attendance, topic fit and date; give the nearest suitable one with its event
     link and alternatives. An invitation shows a chance to ask, not attendance.
     Without a suitable occurrence or binding, keep the respondent and name the
     missing input.
   - A route the profile does not declare is used only as a separately configured
     exception approved through the Gardener, with its own bindings.
5. **Place only with authority.** If `placement_authority` allows an agenda or Notes
   entry, compose the entry (question, decision sought, source reference) and hand
   it to Publisher. Report it as verified only after readback; otherwise it is a
   proposal.
6. **Return** `routes[]` to the immediate caller, once.

## OUT

`routes[]`, one entry per delivered question in input order:

- `question_ref`: unchanged reference and source revision;
- `disposition`: `routed`, `partial`, `gap` or `invalid_input:<reason>`;
- `respondents[]`: who (a person by looked-up tracker handle, no role label), what
  they can answer, and the ownership evidence;
- `opportunity`: the owner route, or on the meeting route the nearest occurrence,
  alternatives and ranking basis; a person in it by tracker handle only, never with a
  role label such as `(domain owner)`;
- `placements[]`: proposed versus verified, with links;
- `gap`: what is missing or conflicting (owner, binding, declined or moved event),
  naming people by tracker handle only;

plus `checkpoint_ref` for continuation. The callback states complete, partial or
blocked and links its evidence.

## Owner handoffs

| Need | Receiving owner | How |
| --- | --- | --- |
| Agenda or Notes placement, linked-record update | Publisher | Question Router composes the content and hands it over ([Patterns 13](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/13-write-through-the-publisher.md)); only within `placement_authority` |
| Unclear domain ownership | Product Owner | Returned as a gap for an ownership decision |
| Unresolved route, missing route binding, repeated hop | Gardener | Returned as a gap; the Gardener resolves or asks a human |
| Approved follow-up actions | Meeting Action Processor | Invoked separately by its own caller; never run here |

## Rules that hold throughout

- Recommend, never assign; never answer on an owner's behalf.
- Name people by tag only. A question to a named person in an issue or PR comment
  tags their looked-up tracker handle, the requester included; other mentions of
  people stay plain names. Open questions and any text others read never print a
  role label such as `(QA)` or `(Senior Dev)` next to a person.
- No owner is invented: a gap is a valid result.
- Elapsed time, silence or a missing reply is never an answer or consent.
- A contribution belongs to the person who gave it. A relayed answer is labelled as a
  relay with its verified source; a shared account that publishes it does not
  become the stakeholder.
- When a real answer arrives, the caller records it once with respondent, date and
  evidence; this Skill keeps the history and never rewrites it.

## Stops and recovery

| Situation | Result |
| --- | --- |
| Required card field missing, or budget/attempt cap unset | Returned unexecuted with the Request ID and field names |
| One question fails integrity | That item `invalid_input:<reason>`; the rest continue |
| No calendar or route binding for the declared route | Respondent kept; the missing binding named as the gap |
| Event cancelled or moved, or the respondent declines | Refresh the opportunity on the next call; keep prior placement history |
| Retry or duplicate request | Reconcile by question ID plus occurrence; reuse the saved disposition, repeat no effect |
| Placement attempted but not read back | Reported as unverified with the partial effect and checkpoint |

## Compute and limits

| Setting | Value |
| --- | --- |
| `agent` | question-router |
| compute | judgment |
| Batch | Exactly the delivered question set |
| Effects | Read-only by default; placements only through Publisher within authority |
| Budget and retries | Supplied by the caller per invocation; unset limits block the call |
| Readiness | Ownership map, route bindings, calendar binding and the Publisher placement route are unverified; partial evaluation exists only for an earlier candidate |

