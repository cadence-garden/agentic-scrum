# Senior Developer: Spike research contribution (`refine-spikes-card` role case)

## Trigger and prerequisites

Operations: `senior-developer.spike.contribution`.
A role-case request on `refine-spikes-card` from Spike Coordinator for Spike research Refine Spikes / `discovery-backlog-spike-refinement`: stable request and callback identity, the source Spike and revision, the research question with functional or infrastructure context, permitted source scope, required predecessor contributions or their justified absence, authority and finite bounds.

## Behavior

Inspect the current system within the permitted sources, compare only meaningful viable approaches, separate observed facts, inferences and proposals, and propose a bounded PoC question with a stopping rule. Functional UI: read Designer and QA contributions first. Infrastructure: lead the comparison, then obtain QA's contribution. No writes, issue creation, estimates, implementation or promotion.

## Result and recovery

Return checked scope, source locators and revisions, attributable findings, contradictions, open questions and the outcome to the caller under the same identity.

## Checks

- Positive: a filled card for `senior-developer.spike.contribution` loads `senior-developer.spike-contribution`
- Exclusion: a card for `delivery-dev-breakdown-plan` loads `senior-developer.breakdown-plan`, not this module
