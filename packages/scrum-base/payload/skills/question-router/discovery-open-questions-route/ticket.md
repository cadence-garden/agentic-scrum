Route open questions · input and output
Skill: [SKILL.md](SKILL.md) · Receiver: Question Router

# Route open questions · card

Callers take this card, fill it, attach the questions with their source issues and
send card and questions to Question Router. An incomplete card comes back unexecuted
with the reason. Semantic pair: `question-route.input.v1` / `question-route.output.v1`.
The envelope is inherited from Request
and Callback;
this card only adds the fields below.

## Readable request (caller fills)

| Question | Fill in |
| --- | --- |
| What is needed and why? | Which questions need a respondent and which decision or stage waits on them |
| Which work? | The questions with stable references, source issues and passages, affected domains, the selected profile |
| What may be done? | Route only; placements only where `placement_authority` allows |
| What answer is expected? | Per question: respondents and what each can answer, the route or opportunity, or the gap |
| Who receives it? | The named caller and return location |

## Readable reply (Question Router fills)

| Question | Fill in |
| --- | --- |
| What happened? | Routed, partly routed or blocked, in one sentence |
| What is ready? | Respondents and routes with links; proposals not shown as verified placements |
| What is open? | Missing or conflicting ownership, missing binding, declined or moved events |
| Who acts next? | The respondent or owner, named by tracker tag only (no role label), marking recommendation versus action already taken |

The readable summary stays above the structured block and must match it; a mismatch
blocks acceptance until reconciled.

## Request fields (Request envelope)

| Field | Value supplied by the caller |
| --- | --- |
| `request_id`, `upstream_request_id` | Stable IDs; a retry keeps them |
| `initiator` | Kind `Assistant` and reference |
| `target_skill` | with Skill and card revisions; receiver and the dispatch binding |
| `preset_ref` | `po-question-route-direct-v1` or `questions-respondent-route-v1` with revision |
| `sources` | ADR-0018 revision, ownership-map revision, source records with expected revisions |
| `bounds` | Finite budget, attempt cap, fallback owner; unset values block dispatch |
| `urgency` | 1–10 or unknown, with source; grants no authority |
| `callback` | Immediate return destination, correlation and allowed continuation |

## Skill fields

| Field | Requirement |
| --- | --- |
| `question_set` | Required; each item: stable question or action reference, source passage, source issue, linked issues. The caller selects and orders; the Skill does not |
| `process_profile` | Required; installed profile and binding revision |
| `return_destination` | Required; immediate caller, correlation, allowed continuation |
| `provenance` | Required; initiator kind and reference, plus the relayed owner request for a manual case |
| `information_needed` | Required per question; what must be answered and the affected domains |
| `known_facts` | Required, may be an explicit empty value; facts and current ownership evidence |
| `route_configuration` | Required; the routes the profile declares with their bindings (domain owner routes; a calendar binding only if the profile declares a meeting route); any undeclared route only as an approved exception |
| `placement_authority` | Optional; allowed agenda or Notes destinations; absent means route only |
| `checkpoint_ref` | Optional; earlier checkpoint, keyed by question ID plus occurrence |

## Reply fields (Callback envelope)

| Field | Content |
| --- | --- |
| `request_id`, `upstream_request_id`, `callback` | Echoed from the request |
| `outcome` | `complete`, `partial`, `blocked` or `failed` |
| `routes[]` | One per delivered question, in input order |
| `routes[].question_ref` | Unchanged reference and source revision |
| `routes[].disposition` | `routed`, `partial`, `gap` or `invalid_input:<reason>` |
| `routes[].respondents[]` | Human, domain Product Owner or Gardener per domain, a person by looked-up tracker handle (no role label), what each can answer, ownership evidence |
| `routes[].opportunity` | Owner route; on a declared meeting route the nearest occurrence with event link, alternatives and ranking basis. A person by tracker handle only, never with a role label such as `(domain owner)` |
| `routes[].placements[]` | Proposed versus verified, with links |
| `routes[].gap` | What is missing or conflicting, people by tracker handle only; the question stays open |
| `checkpoint_ref` | Saved continuation and refresh rule for moved or cancelled events |

| Outcome | Must contain | Caller may then |
| --- | --- | --- |
| complete | Full `routes[]`, checked evidence, correlation | Continue only as predeclared |
| partial / blocked | Questions without owner or opportunity, missing binding, pending owner and wake condition | Keep those questions open; invent nothing |
| failed | Observed error, partial effects, safe checkpoint, next owner | Reconcile actual state before any permitted retry |

Receipt, acceptance and the caller's continuation are separate events. A duplicate
reply reuses the saved disposition and repeats no effect.
