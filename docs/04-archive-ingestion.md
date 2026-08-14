# Archive Ingestion Framework

## Objective

Convert received archival material into preserved, searchable, attributable evidence without altering originals, losing provenance, contaminating canon, or prematurely deciding what matters.

The archive operation is intellectual archaeology, not bulk summarization.

## Intake states

```text
RECEIVED
→ REGISTERED
→ VALIDATED or QUARANTINED
→ EXPANDED
→ NORMALIZED
→ EXTRACTED
→ REVIEWABLE
→ ADJUDICATED
→ CLEARED or RESTRICTED
→ PUBLISHED
```

These states apply to exact artifact versions. A replacement archive is a new artifact, even if it has the same filename.

## Stage 1: custody registration

Before extraction, create a source intake record containing:

- exact filename, byte size, SHA-256, and receipt timestamp;
- sender, custodian, transfer channel, and any accompanying description;
- storage location and access restrictions;
- malware/scanning status when available;
- archive validation result;
- expected contents and any mismatch;
- whether the item may contain private correspondence, personal data, or third-party work.

The original MUST remain read-only. Processing MUST occur on a copy or in a controlled working area.

## Stage 2: validation and quarantine

Validation SHOULD check:

- container integrity and central directory;
- encryption or password protection;
- nested archives and recursion limits;
- path traversal, absolute paths, links, and unsafe filenames;
- file size and expansion-ratio limits;
- duplicate hashes;
- detected type versus extension;
- corrupted, truncated, or partial transfers.

An anomalous container MUST remain `QUARANTINED`. Recovery attempts MUST create new derivatives and preserve their tools, commands, hashes, and results.

Current application:

- the WeTransfer bundle is suitable for a controlled inventory but is not yet adjudicated;
- the OneDrive bundle fails ordinary ZIP directory validation and must not be treated as a successfully ingested archive.

## Stage 3: lossless inventory

Build a manifest before content interpretation. Each entry receives:

- container artifact ID;
- full original relative path;
- original filename and normalized display name;
- byte hash, size, dates, and detected MIME;
- nesting parent;
- duplicate and possible-version relationships;
- extraction support status;
- provisional sensitivity and rights flags.

The inventory MUST preserve old, odd, temporary, duplicate, and apparently irrelevant items until reviewed. Filenames such as `OLD`, `backup`, `draft`, or `tmp` are evidence about history, not deletion instructions.

## Stage 4: preservation derivatives

Create normalized derivatives only where they improve access:

| Source type | Preservation/access derivative | Location model |
|---|---|---|
| DOC/DOCX/RTF/ODT/WPD | original plus normalized PDF and structured text where possible | page, paragraph, heading path |
| PDF | original plus page images, layout text, and OCR text when needed | page and bounding box |
| PPT/PPTX | original plus slide images/PDF and extracted elements | slide and element |
| MP3/M4A/video | original plus waveform metadata, transcript, speaker segments | timestamp range |
| Email | original message plus parsed headers, body, and attachment links | message part and attachment |
| Image/scan | original plus OCR and visual description | image region/bounding box |
| HTML/text | original bytes plus normalized Unicode text | line/character offsets |
| Legacy/unknown | original plus best-effort controlled conversion | conversion-specific pointer |

Derivatives MUST identify the exact source hash and processing tool/version. OCR and transcription text MUST be labeled as machine-derived and remain correctable.

## Stage 5: structural segmentation

Segment content into addressable passages without discarding context. Preserve:

- headings and document hierarchy;
- page or time boundaries;
- footnotes, captions, tables, diagrams, annotations, and marginalia;
- speakers and turns in recordings or correspondence;
- quoted material versus author commentary;
- surrounding context sufficient to interpret a passage.

Passage IDs should be deterministic relative to the exact derivative version where practical.

## Stage 6: analytical extraction

Automated analysis MAY propose:

- people, organizations, works, dates, and places;
- repeated phrases and terminology shifts;
- candidate claims and concepts;
- cited or apparently influential works;
- agreement, contradiction, qualification, and development;
- book/chapter relevance;
- implementation examples, diagrams, or operational instructions;
- rights or privacy risks.

Every proposal MUST link to exact passages. The analysis layer may prioritize review; it may not adjudicate canon, authorship, rights, or publication.

## Stage 7: human review and adjudication

Review queues SHOULD separate:

1. high-likelihood Greco-authored material;
2. material relevant to the Prologue, Looking Forward, or Chapter 21;
3. repeated terms and candidate doctrine upgrades;
4. contradictions and chronological developments;
5. third-party works and lineage relationships;
6. implementation artifacts;
7. sensitive, private, or rights-uncertain material;
8. extraction failures and ambiguous files.

Reviewers use the [claim adjudication record](./templates/claim-adjudication-record.md). Rejection is a retained outcome, not deletion.

## Stage 8: rights and publication gate

Before public use, determine:

- creator and rights holder where known;
- public-domain, licensed, permissioned, fair-use-dependent, restricted, or unknown basis;
- quotation and display limits;
- privacy, confidentiality, and living-person concerns;
- whether discovery metadata may be public even when content is restricted;
- whether the source may be used for internal retrieval but not displayed or quoted.

Legal conclusions require qualified review. The system records decisions and evidence; it does not manufacture rights.

## Stage 9: release and rollback

Published records MUST belong to a versioned release. A release receipt identifies:

- included source, passage, claim, and concept versions;
- adjudicators and publication approver;
- rights decision versions;
- search/index build version;
- known limitations.

Corrections create a new release and preserve the prior state for audit. Urgent unpublication MAY hide public access while retaining internal custody and the reason.

## Agent operating contract

An ingestion agent MUST:

- preserve originals and exact paths;
- work from immutable hashes;
- retain strange fragments and contradictions;
- separate extraction from interpretation and adjudication;
- cite exact file/page/section/time for every proposed claim;
- state extraction uncertainty;
- distinguish Greco material, third-party material, correspondence, generated content, and unknown authorship;
- stop on unsafe containers, unsupported formats, password protection, or material expansion anomalies;
- never rewrite a source or silently merge versions;
- never declare canon, permission, or publication readiness.

## First archive-ingestion deliverable

The first implementation slice should produce:

1. immutable custody records for both received bundles;
2. a complete safe manifest for the valid bundle;
3. a quarantine/recovery record for the anomalous bundle;
4. duplicate and format reports;
5. a small, human-reviewed extraction cohort spanning text, PDF, audio, and legacy formats;
6. exact source-to-passage-to-claim provenance for that cohort;
7. no public publication and no automatic doctrinal upgrades.

## Acceptance query

For any extracted claim, an operator must be able to answer:

> Which exact bytes did this come from, how were they transformed, where is the original expression, who proposed this interpretation, who reviewed it, what may we do with it, and where has it been used?
