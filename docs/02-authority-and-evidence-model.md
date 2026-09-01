# Authority and Evidence Model

## Why two axes are required

The system MUST keep **attribution class** separate from **evidence maturity**.

“Greco canon” describes whose authoritative work a statement belongs to. “Corroborated” describes the strength of the evidence for an interpretation. A frequently repeated editorial inference does not become canon, and an unpublished letter directly written by Greco remains a direct Greco source even if it is not part of the published canon.

The [Constitutional Boundaries](./CONSTITUTION.md) add a third non-substitution rule: corpus authority and implementation evidence remain in different systems. Neither axis may be upgraded by a deployment or field outcome.

These codes are the Greco World profile’s authority vocabulary. Reusable infrastructure MUST model generic evidence maturity, statement form, scoped authority, and display vocabulary separately; it MUST NOT hard-code `GC`, `GD`, or other Greco labels as universal World semantics.

## Attribution classes

| Code | Class | Meaning | Public use |
|---|---|---|---|
| `GC` | Greco Canon | Published or explicitly authorized Greco work in its controlled form | Quote and characterize within rights and editorial constraints |
| `GA` | Greco Archive | Direct Greco material with verified or adjudicated authorship, but unpublished, informal, incomplete, or not canonized | Label archival status; permission may be required |
| `GD` | Greco Doctrine | A proposition reconstructed across multiple Greco sources | Present as reconstruction with supporting passages, never as a quotation |
| `CC` | Continuity Commentary | Interpretation, framing, extension, or proposal by the Continuity Project | Attribute to the project |
| `RW` | Related Work | Work by another person or tradition | Attribute to the actual creator and describe the relationship |
| `LF` | Living Field | Contemporary research, implementation, criticism, or observed practice | State evidence type, date, and limits |
| `FI` | Field Insight | Learning derived from a Continuity/Emergence/Scend engagement | Anonymize or permission; do not universalize |
| `GX` | Generated/Exploratory | AI output, unreviewed note, hypothesis, or draft synthesis | Not evidence; never present as source authority |

## Evidence maturity

| Level | Name | Required evidence |
|---|---|---|
| `E0` | Registered | Stable source identity, custody record, and hash exist |
| `E1` | Processed | Content was safely extracted, OCR’d, or transcribed with tool and version recorded |
| `E2` | Located | Passage or assertion has an exact source pointer |
| `E3` | Corroborated | Independent passages, document relationships, or contextual evidence have been assessed |
| `E4` | Adjudicated | A named human reviewer approved attribution, interpretation, confidence, and contradictions |
| `E5` | Cleared | Publication or product use has passed rights, privacy, and editorial review |

Evidence maturity is monotonic only for the same immutable record version. A changed passage, claim, or source relationship creates a new version and new adjudication requirement.

## Publication confidence labels

The editorial labels can be retained as a reader-friendly projection:

- **Green — Canon**: `GC` with adequate evidence and clearance for the specific use.
- **Blue — Repeated Doctrine**: `GD` supported by multiple qualified passages and human adjudication.
- **Yellow — Strong Editorial Reconstruction**: `GD` or `CC` with explicit reasoning and bounded confidence.
- **Gray — Open or Contextual**: material that remains incomplete, contested, historical, or insufficiently supported.
- **Red — Do Not Attribute/Publish**: failed authorship, provenance, rights, privacy, or evidentiary gate.

Color is a display aid. The underlying codes and receipts remain authoritative.

## Archive discovery types

Every substantive discovery SHOULD be classified as one or more of:

1. **New doctrine** — a potentially distinct proposition not yet represented.
2. **Stronger evidence for known doctrine** — new direct or corroborating evidence that may change confidence.
3. **Contradictory or developmental evidence** — evidence that Greco changed, qualified, or contradicted a position.
4. **Historical or contextual material** — events, relationships, influences, terminology, or circumstances.
5. **Implementation material** — designs, instructions, cases, diagrams, ledgers, or operational proposals.
6. **Editorial relevance** — possible bearing on the book, Prologue, Looking Forward, or Chapter 21.
7. **Relationship or rights relevance** — evidence about contributors, custodians, permissions, or stewardship.

The extraction agent MUST NOT suppress material solely because it does not fit an existing concept.

## Claim rules

A claim record MUST:

- contain one contestable proposition;
- point to one or more exact passages;
- identify the speaker or inferred author separately from the source custodian;
- record whether it is quotation, paraphrase, or reconstruction;
- identify attribution class and evidence maturity;
- preserve supporting, qualifying, and contradicting passages;
- record who or what created the claim and who adjudicated it;
- retain uncertainty and alternative readings;
- never use an AI-generated summary as source evidence.

Claim adjudication is independent of source publication status. A published source may support an ambiguous or reconstructed proposition; an unpublished direct source may support a clear source-bound assertion. Passage is the atomic evidence unit and claim is the atomic reasoning unit.

Every generic claim record MUST carry explicit World scope for its authority classification, while source and passage identity may remain portable where their custody and rights permit.

## Provenance rules

Every transformation MUST retain a derivation chain:

```text
received archive
→ contained file
→ normalized preservation copy
→ extracted text or media transcript
→ passage
→ claim
→ concept relationship
→ published answer or artifact
```

The user must be able to move backward from any public statement to the exact source and forward from a source to every derived use.

## Contradiction policy

Contradictions MUST be modeled, not resolved through silent rewriting. A reviewer may classify a difference as:

- direct contradiction;
- development over time;
- audience- or context-specific framing;
- terminology change;
- apparent contradiction requiring more evidence;
- duplicate or derivative wording rather than independent support.

## Negative authority rules

The system MUST reject these substitutions:

- same author instead of exact source;
- same document instead of exact passage;
- similar wording instead of verified quotation;
- repeated web copies instead of independent evidence;
- archive custody instead of authorship;
- authorship instead of publication authority;
- editorial confidence instead of canon status;
- retrieval relevance instead of truth;
- field success instead of general validity.
- field evidence instead of Greco Canon or Doctrine;
- Greco Canon or Doctrine instead of local feasibility or effectiveness evidence.

## Adjudication roles

At minimum, the governance model needs separable roles for:

- **custodian** — confirms receipt and preservation context;
- **extractor** — creates machine-readable derivatives;
- **analyst** — proposes passages, claims, concepts, and relationships;
- **editorial adjudicator** — decides attribution and interpretive confidence;
- **rights reviewer** — determines allowed uses;
- **publisher** — approves public presentation;
- **corrector** — submits or adjudicates later challenges.

One person may hold multiple roles in an early-stage project, but the actions and receipts MUST remain distinct.
