# Archive Custody Manifest

## Status

- Manifest date: 2026-09-01
- Custody mode: local immutable source files
- Git policy: source archives are intentionally excluded from ordinary Git
- External/off-machine backup: `NOT VERIFIED`
- Comprehensive ingestion: `NOT PERFORMED`

This manifest preserves identity and custody status without placing 1.7 GB of source archives into the repository. The local files MUST remain unmodified. If a source must be replaced or recovered, the new bytes receive a new identity and custody record.

## Received containers

| Local filename | Bytes | SHA-256 | Local timestamp | Status |
|---|---:|---|---|---|
| `OneDrive_1_8-6-2026.zip` | 195,924,111 | `46754c2eb0a679534c8f0c4995fdcc9b4cf9fa0384cdb19f6b17ec869f7d96e0` | 2026-08-06 15:24:38 -07:00 | `QUARANTINED_INCOMPLETE` |
| `wetransfer_wetransfer1-tony-2026-8-5_2026-08-05_2225.zip` | 1,581,101,303 | `8af2fc3e77713c4be4644efa459832193e3cfcd1caa517dc08d33bbccce25a5c` | 2026-08-06 09:32:18 -07:00 | `REVIEWABLE_NOT_INGESTED` |

Hashes were recomputed from the local files on 2026-08-14 and matched the previously recorded identities.

## Registered archive-area artifact: Ken continuity document

The following non-container artifact is registered for identity and custody only. It is not admitted to Greco Canon or Doctrine, and it is not treated as final public copy.

| Local filename | Bytes | SHA-256 | Observed file timestamp | Package metadata | Status |
|---|---:|---|---|---|---|
| `THG-The Work Continues _kr.docx` | 22,416 | `25e9c2f00049631a64b0bb01992da67bc58625a50d0266fd842094c76df2a95d` | 2026-08-31 09:48:31 -07:00 | DOCX; no title; creator/last modified by `Ken Ri`; revision `7`; internal created `2026-08-31T03:31:00Z`, modified `2026-08-31T03:44:00Z` | `REGISTERED_LOCAL_ONLY` |

Observed source indicators are limited to the filename suffix `_kr`, the document signature `Ken Richings (assistant to Tom)`, and the package metadata `Ken Ri`. Sender, custody transfer, and identity normalization are not independently established by this repository. The document was inspected read-only through its DOCX metadata and text part; it was not rewritten or admitted as a manuscript or public release.

| Intake field | Current observation |
|---|---|
| Sender/source | `ASSERTED_BUT_UNVERIFIED` — filename, signature, and metadata indicators only |
| Custody | Original present locally under `docs/archives/`; not externally backed up or tracked by Git |
| Authenticity | `UNVERIFIED` |
| Rights | `UNRESOLVED` — no permission or rights-holder receipt registered |
| Editorial status | `UNREVIEWED_WORKING_SOURCE` — chronology/context signal only; not final public copy |
| Canon/Doctrine status | `NOT_ADMITTED` |
| Processing scope | Metadata and read-only text inspection only; no broad archive extraction |

## Container findings

### OneDrive container

Standard ZIP validation cannot find a usable end-of-central-directory record. Recovery-oriented inspection previously exposed a large prepended region and only a small number of embedded Office theme entries.

Required handling:

- keep the received bytes unchanged;
- retain `QUARANTINED_INCOMPLETE` status;
- seek a clean replacement from the source custodian or perform controlled recovery into a new derivative;
- record any recovery tool, command, output hash, and limitation separately;
- do not infer archive completeness from partially recoverable entries.

### WeTransfer container

A read-only listing exposed 718 heterogeneous entries. One exact contained PDF was used in Credit Commons Slice 001. The archive has not been comprehensively extracted, deduplicated, rights-reviewed, or intellectually adjudicated.

Required handling:

- use read-only or derivative-based processing;
- identify every extracted artifact by container hash, contained path, artifact hash, processor, and processor version;
- do not treat presence in the archive as authorship, Canon, rights clearance, or publication eligibility.

## Repository policy

The `.gitignore` excludes:

```text
/docs/archives/*.zip
/docs/archives/*.docx
*:Zone.Identifier
```

Windows download-zone alternate-data-stream files are transport metadata and are not project evidence.

Do not use `git add -f` for these archives. A future durable object-storage decision requires its own ADR, access policy, integrity verification, and backup receipt.

## Recovery procedure

If the local archives are unavailable when work resumes:

1. obtain replacement bytes from the archive custodian;
2. compute SHA-256 before extraction;
3. compare against this manifest;
4. if the hash differs, register a new container identity rather than silently replacing this one;
5. restore the local file under `docs/archives/` only after confirming adequate disk, privacy, and access controls.

The executable Slice 002 fixture does not require either archive binary. It consumes the committed Slice 001 records and exact source hash.
