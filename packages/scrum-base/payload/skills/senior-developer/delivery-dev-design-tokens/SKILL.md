---
name: delivery-dev-design-tokens
description: For the files a developer is changing in a product mid-way through a design-system migration, decide which token system governs each file, which tokens fit the traced role, which moves are unsafe and which missing tokens to propose to the design authority; Senior Developer returns the decision and writes nothing.
---

# Design tokens

Owner: Senior Developer · Ticket: [ticket.md](ticket.md)

Standard: Skill · Issue standard

## Purpose

While a product carries two token systems at once, the usual defect is mixing them inside one component, and a tidy-looking cleanup can quietly change what renders. This Skill answers one question per file: which system owns it, and what does that mean for the change at hand. It decides only which system applies. The values of the tokens, pairing rules and the accessibility bar belong to the design authority named in the deployment; this Skill cites them and never restates them. It edits no file and adds no token. Which files are in scope is the caller's choice ([Patterns 04 · Skill does only its job](cadence-resource:@cadence-garden/assistant-base:cadence-patterns/patterns/04-skill-does-only-its-job.md)).

**Executor.** Senior Developer, as internal guidance during implementation. Drafting compute.

## Who calls it

Only Senior Developer calls this Skill; no Flow calls it directly. A manual request from the owner reaches Senior Developer through the Gardener and is recorded as provenance.

| Caller and preset | When | Context it supplies | Returns to |
| --- | --- | --- | --- |
| Senior Developer running [Ship a Story](../delivery-dev-story-ship/SKILL.md) (implement step, [](../delivery-dev-story-implement/SKILL.md)) | An implementation step touches colour, theme, typography, spacing or layout | Files being edited, intended visual change, bindings, `migration_item` when the migration is the task | The suspended implementation checkpoint |
| Senior Developer, `design-tokens-direct-v1` (published in the Request contract) | A direct question about which system applies, including a manual request | Named files, intended change, bindings, provenance | The immediate caller |

## Inputs and prerequisites

One filled [ticket.md](ticket.md) for the files of one change. Required: `files[]` (repository-qualified paths with base revision), `change_intent` (visual property and semantic role), `token_systems` binding (file pattern → owning system), `design_authority` binding (catalogues, pairing rules, accessibility bar), `bounds`, `return_destination`, `provenance`. Optional: `migration_item`, the item that makes the migration itself the task.

## Procedure

1. **Check the card.** It is complete; every listed file exists at the stated repository and revision; both bindings are supplied and resolve. A missing or unknown file returns `invalid_input:file_not_found`; a missing binding returns `blocked: binding_missing`. No file is added or dropped here.
2. **Read the design authority** references that the binding names. Cite them in the result; do not copy their content.
3. **Map each file** through `token_systems` to its owning system. The file decides, not taste: a file owned by system A uses system A even if system B is newer or cleaner. A file with no mapping, or more than one, is reported as `unmapped` with the reason, never guessed.
4. **Trace the semantic role** the change needs and name the tokens in the owning system that serve it.
5. **Flag unsafe moves**, unless `migration_item` makes the migration the task for that item:
   - aligning a colour family across files, since compatibility defaults can still differ between systems;
   - relying on a host value crossing into a system through a bridge that is specified but not built;
   - patching a runtime value only in a shared library while a build alias sends that import elsewhere;
   - altering how themes are applied, how the brand is wired, or values the server injects, unless the scope names it;
   - hand-editing generated or duplicated ramps.
   Also flag any component that would end up using both systems.
6. **Missing tokens.** When the owning system has no token for the role, say so, stop for that value and return a proposal addressed to the design authority. Never invent or add a token.
7. **Return** the per-file decision to the caller.

```mermaid
flowchart TD
  A["Receive card: files, intended change, bindings"] --> B{"Files exist and bindings resolve?"}
  B -->|"File missing"| X["invalid_input"]
  B -->|"Binding missing"| Y["blocked"]
  B -->|Yes| C["Read design authority references"]
  C --> D["Map each file through token_systems"]
  D --> E["Trace semantic role; flag unsafe moves unless migration is the task"]
  E --> F{"Token exists for the role?"}
  F -->|No| P["Proposal for the design authority"]
  F -->|Yes| G["Name the tokens"]
  P --> Z["Return per-file decision"]
  G --> Z
```

## Result / OUT

| Status | Meaning |
| --- | --- |
| `decided` | Every file mapped with tokens named |
| `partial` | Some files `unmapped` or some values waiting on a missing-token proposal |
| `blocked` | A binding is missing or does not resolve |
| `invalid_input:<reason>` | A listed file does not exist at the stated revision |

Per file: `system` (or `unmapped` with reason) and `tokens` citing the design authority; overall `risks[]` (mixing within a component, flagged unsafe moves) and `missing_tokens[]` as proposals. Nothing is edited or published.

## Handoffs to other owners

| Situation | Goes to |
| --- | --- |
| A missing token | The project design authority named in `design_authority`, as a proposal in OUT; the caller routes it |
| Applying the decision to code | The caller (normally [Implement](../delivery-dev-story-implement/SKILL.md) inside [Ship a Story](../delivery-dev-story-ship/SKILL.md)) |
| Tracker writes | None; this Skill writes nothing |

## Stops and recovery

- A missing binding blocks only the files that depend on it; the rest are still decided.
- Ambiguity is reported, never resolved by preference.
- The Skill has no side effects: a retry recomputes from the same revisions and bindings, and a duplicate request returns the saved result.

## Compute and limits

| Setting | Value |
| --- | --- |
| `agent` | senior-developer |
| compute | drafting |
| Batch | The files of one change per card |
| Budget | Bounds, attempt cap and fallback owner from the card |
| Readiness | Authored contract only; `token_systems` and `design_authority` bindings unverified, no pinned evaluation |

