# Provider evidence and capability boundary

Primary documentation checked 2026-10-18. These sources describe provider
interfaces; they do not establish installed connector support, authorization,
native agent compliance or successful live execution.

- Google documents dropdown definitions at tab scope and chip instances with
  their own selected option. Definitions and instances must be read back; a
  selected value alone does not identify an authenticated approver. Definition
  edits can affect multiple instances, so preserve unrelated options and verify
  every affected instance. See [dropdown guide](https://developers.google.com/workspace/docs/api/how-tos/dropdowns).
- Google batch updates validate and apply requests atomically. Strict writes use
  `writeControl.requiredRevisionId`; stale revisions are rejected. `targetRevisionId`
  permits merging collaborator changes and is not equivalent to strict revision
  comparison. Replies can omit useful content, so reread the affected document.
  See [batchUpdate](https://developers.google.com/workspace/docs/api/reference/rest/v1/documents/batchUpdate).
- Build the selected request types and field masks from the current provider
  schema and freshly read positions. Confirm the installed connector exposes
  them; do not invent unsupported request fields. See [request reference](https://developers.google.com/workspace/docs/api/reference/rest/v1/documents/request).
- Google's editor help describes collapsible headings in pageless documents.
  This is editor behavior, not proof that a connector can set or read the same
  state. Verify selected layout effects and preserve document content and
  navigation. See [screen-reader layout guidance](https://support.google.com/docs/answer/1632201?hl=en).
- Use visible text labels or other redundant cues for state and category. Color
  must not be the sole carrier of meaning. Consumer styles still require accessible
  contrast and provider verification. See [W3C Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html).

Before live acceptance demonstrate native tab/layout/dropdown read-write-readback,
fresh per-batch revision rejection, human-edit preservation, full-document
verification and uncertain-response recovery on an explicitly authorized target.
For backlog execution, demonstrate atomic enforcement of both target and review
guards plus durable operation lookup and authority revocation. The package's
neutral fixtures prove callback behavior only. Missing capabilities block their
dependent effects; generic fallback or disabled write guards are not substitutes.

## Document design references

These references explain the existing [notes and review policy](meeting-workspace.md#notes-and-review)
and agenda contract.
They do not add formatting defaults or change execution behavior. Review dated
2026-10-18 distinguishes the accessibility standard and provider documentation
from teaching material, secondary explanations and practitioner guidance.
The mapping below is a design interpretation, not proof of a universal cognitive
benefit, a certified document or an independently tested consumer integration.

| Reference | Existing rule it helps explain | Evidence type and limit |
| --- | --- | --- |
| [How People Read Online — William & Mary](https://guides.libraries.wm.edu/writing-for-web/how-we-read-online) | Make outcomes, meaningful headings and item labels easy to scan. | Readable library guide summarizing reading-pattern research; not a mandate for one layout or a claim that every reader scans identically. |
| [BLUF communication](https://en.wikipedia.org/wiki/BLUF_(communication)) | Put the useful outcome or decision before supporting detail. | Readable secondary definition of a writing convention; not experimental proof or a requirement to print a BLUF label. |
| [Cognitive Aspects for Design — Cambridge](https://www.cl.cam.ac.uk/teaching/1718/IntDesign/Cognitive.pdf) | Group related information, keep important context available and use clear visual hierarchy. | Readable teaching slides on attention, memory, recognition and grouping; no fixed item-count, paragraph-count or quantitative benefit is adopted. |
| [Supplied SCITEPRESS paper](https://www.scitepress.org/Papers/2004/26217/26217.pdf) | No rule attributed until the paper can be inspected. | Retrieval failed during this review; retained as an unverified supplied reference, not supporting evidence. |
| [WCAG 2.2: Use of Color — W3C](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) | Keep visible text labels or another redundant cue; color alone never conveys status, category or required action. | Primary explanation of SC 1.4.1; this criterion alone does not establish contrast compliance or complete WCAG conformance. |
| [Progressive Disclosure — The Decision Lab](https://thedecisionlab.com/reference-guide/design/progressive-disclosure) | Keep concise current notes and review outcomes accessible while linking supporting detail; optional collapsible history still needs provider support. | Readable secondary design explanation, including discoverability costs; no required native collapse or permission to hide unresolved actions. |
| [Von Restorff Effect — Laws of UX](https://lawsofux.com/von-restorff-effect/) | Use restrained emphasis for important information, with text labels and accessible contrast. | Readable secondary summary; no universal memory guarantee, mandatory palette or color-only encoding. |
| [Effective Meeting Agenda — PerformYard](https://www.performyard.com/articles/effective-meeting-agenda-practices-and-template) | State an agenda item's purpose and expected outcome, supported by relevant context. | Readable practitioner guidance; its example timings and owners do not authorize invented estimates, assignments or new agenda defaults. |
| [Work with dropdown chips — Google Docs](https://developers.google.com/workspace/docs/api/how-tos/dropdowns) | Where explicitly selected and supported, preserve native review controls and verify definitions and instances after writing. | Primary provider documentation; a chip value is not authenticated approval, connector support or live readback evidence. |

User acceptance of repeated notes generation, formatting and configuration is
recorded separately in `source-discovery-notes-process` maturity. These links do
not promote transcript import, Prepare or separately invoked follow-up execution.
