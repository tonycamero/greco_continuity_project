# Credit Commons Vertical Slice 001

## Purpose

Prove the smallest real-data knowledge path against one source from Ken’s archive:

```text
archive container
→ exact source artifact
→ lossless passages
→ candidate claims
→ concept relationships
→ bounded adjudication
→ Compendium concept prototype
→ Ask Nemo golden answer
→ exact source passages
```

This is a knowledge-model proof, not broad archive ingestion, a public release, an Ask Nemo runtime, or ratification of ADR-0001.

## Selected source

**Thomas H. Greco Jr., “Reclaiming the Credit Commons: Towards a Butterfly Society.”**

Why this source was selected:

- it is unquestionably relevant to Credit Commons and mutual credit clearing;
- the archive copy is final-form, page-addressable, and visually clean;
- the PDF is bylined to Thomas H. Greco Jr. and carries `TG` author metadata;
- the content is externally corroborated as Greco’s 2012 chapter in *The Wealth of the Commons*;
- Thomas’s own Beyond Money site identifies it as his published chapter;
- the source contains definitions, prescriptions, empirical assertions, predictions, and acknowledged limitations, making classification mistakes visible.

## Scope executed

- The original archive remained untouched.
- One exact contained PDF was copied to a temporary working directory.
- Outer-container and inner-source hashes were recorded.
- All ten pages were rendered and visually inspected.
- Six passage groups were transcribed without interpretive rewriting.
- Seven claim records were proposed and classified.
- One concept prototype was created.
- One Nemo answer was constructed and checked against exact passages.
- No source was added to a public release.
- No Doctrine record was created from this single source.
- No archive-wide index, extraction, or deduplication was performed.

## Artifact map

- [Source record](./source-record.md)
- [Exact passages](./passages.md)
- [Claims and adjudication](./claims-and-adjudication.md)
- [Credit Commons concept prototype](./concept-credit-commons.md)
- [Ask Nemo golden-question proof](./nemo-golden-question.md)
- [Machine-readable records](./records.json)

## Proof result

The source-to-answer spine works at documentation/prototype level.

The proof also reveals an important gate: source classification is sufficiently supported for a **proposed `GC` Greco Canon record**, but the repository does not yet name a human editorial adjudicator or rights reviewer for this release path. Under the framework, the record therefore stops at `E3 CORROBORATED`; it does not silently claim `E4 ADJUDICATED` or `E5 CLEARED`.

The knowledge model is internally coherent enough to proceed to named human adjudication. ADR-0001 should remain `PROPOSED` until that authority acts and the same contracts are implemented and tested in code.

Follow-on: [Credit Commons Slice 002](../credit-commons-slice-002/README.md) consumes these records in an executable pre-formation contract fixture. It does not change this slice’s `E3` status.

## Constitutional finding

This slice proves why the [epistemic boundary](../../CONSTITUTION.md) is necessary:

- The PDF canonically establishes that Greco made particular arguments, prescriptions, empirical assertions, and predictions.
- It does not independently establish the external truth of its historical figures, the effectiveness of every credit-clearing arrangement, or the future success of an Internet-like trading network.
- Later deployments may test applications of these ideas, but their outcomes cannot rewrite this source or promote a new proposition into Greco Doctrine.
