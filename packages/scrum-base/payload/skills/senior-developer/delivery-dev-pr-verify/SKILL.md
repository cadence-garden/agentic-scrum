---
name: delivery-dev-pr-verify
description: Senior Developer's internal helper that runs the full Test Plan against one exact local revision before any commit or PR, captures browser and command evidence, obtains independent evidence judgments and returns revision-specific results to the calling delivery Skill.
---

# Pre-publication verification

Owner: Senior Developer · Ticket: [ticket.md](ticket.md)

Standard: Skill · Issue standard

## Purpose

Prove, before anything is committed or published, what one local revision actually does against its Test Plan (acceptance criteria and QA refinement scenarios). Results are tied to the source issue, repository and base, the verified working-tree fingerprint and evidence per Test Plan item, kept apart per target, so the caller can match them to the committed head and later to the hosted PR. No PR has to exist. This Skill never commits, pushes, publishes or moves a status, and it stops only runtime resources it owns or was explicitly allowed to stop. The publication gate itself stays with the caller.

**Executor.** Senior Developer in author-verification mode. Internal helper; it has no standalone launch command.

## Who calls it

No Flow calls this helper. A manual request reaches Senior Developer through the Gardener, which records it as `provenance`.

| Caller and preset | When | Context it supplies | Returns to |
| --- | --- | --- | --- |
| Senior Developer running [Story delivery](../delivery-dev-story-ship/SKILL.md), `delivery-verify-v1` | Before the first commit, push or PR, and after every repair | Full Test Plan, fingerprint, checkout, verification profile (from the Story delivery request) | The suspended Story delivery checkpoint |
| Senior Developer running [PR Return response](../delivery-dev-pr-review-respond/SKILL.md), `delivery-verify-v1` | Re-verification of a corrected revision | Refreshed Test Plan and the corrected fingerprint (from the PR Return response request) | The suspended PR Return response checkpoint |

## Inputs and prerequisites

One filled [ticket.md](ticket.md): `test_plan`, `revision`, `environment`, `judge`, plus the request envelope's return destination and `provenance`. The lint/fix and format results of [Implement scoped change](../delivery-dev-story-implement/SKILL.md) must be present for this exact fingerprint.

## Procedure

1. **Check preconditions.** Confirm the checkout and fingerprint, that unrelated changes are kept, and that lint/fix and format results exist. Otherwise return `blocked` with the missing precondition.
2. **Prepare the runtime.** Confirm the configured API and environment; use the browser and capture mechanics the verification profile names.
3. **Run the Test Plan** in order. Capture and look at screenshots of meaningful visual states; record expected and actual results and command output, each mapped precisely to its step. Keep raw failure evidence from before any repair.
4. **Sort failures.** A product failure returns a repair handoff: the caller runs [Implement scoped change](../delivery-dev-story-implement/SKILL.md) in `verification-repair` and then this whole plan again. An external limitation (access, environment, test data) is written under its unchecked item with what was tried, why it failed, what was still checked and the next action. A product failure is never relabelled as external. Run the focused regression or risk coverage and surrounding checks that apply.
5. **Get an independent judgment.** Fill the card with preset `verify-evidence-judgment-v1` for Evidence Judge, Skill: the criteria word for word, raw evidence, the claimed mapping and the exact revision; never the diff, plan or rationale. Return the per-criterion verdicts as received.
6. **Clean up and return.** Stop or pause only owned or explicitly authorized resources, confirm the cleanup (or record what is left) and return the OUT.

```mermaid
flowchart TD
  A["Receive the verify card"] --> B{"Checkout, fingerprint and checks present?"}
  B -->|No| X["blocked with the missing precondition"]
  B -->|Yes| C["Run the full Test Plan with evidence"]
  C --> D{"Product failure?"}
  D -->|Yes| R["Return a repair handoff"]
  D -->|No| E["Record external limits; run coverage checks"]
  E --> F["Independent evidence judgment"]
  F --> G["Confirm cleanup"]
  R --> G
  G --> Z["Return revision-specific results"]
```

## Result / OUT

`passed`, `failed`, `partial` or `blocked` for the exact revision, with every step's result and notes, screenshot paths, commands and their results, the unchanged judgments (`proven`, `not proven`, `contradicted`) and the cleanup state. The caller decides the gate: after a real attempt, a documented external gap may still let a draft go out that states its partial coverage plainly; a known product defect or a missing attempt cannot.

## Handoffs to other owners

| Situation | Goes to | Contract and preset |
| --- | --- | --- |
| Independent evidence judgment, every run | Evidence Judge | `verify-evidence-judgment-v1` |

There are no external writes, so Publisher is not called; evidence is published later by the caller through Publisher.

## Stops and recovery

- Missing preconditions, environment or judge binding block the call with the precise gap; checks never silently skip.
- Every repair needs a full rerun of the Test Plan with fresh evidence; earlier results never carry over to a new fingerprint.
- Incomplete cleanup is reported, never hidden.

## Compute and limits

| Setting | Value |
| --- | --- |
| `agent` | senior-developer |
| compute | adversarial |
| Batch | One revision per call |
| Budget | Supplied by the ticket; unset limits block dispatch |
| Readiness | Authored contract only. The judgment Skill and card are defined; the preset `verify-evidence-judgment-v1` is installed on ([preset module](../../../agents/senior-developer/modules/verify-evidence-judgment-preset.md)) and Evidence Judge is installed in the assistant-base tools. No pinned evaluation of this revision. |

