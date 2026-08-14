# Greco-to-Sibling-World Formation Contract

## Status and purpose

- Contract status: `PROPOSED CROSS-REPOSITORY SEAM`
- Runtime status: `NOT IMPLEMENTED`
- Shared type status: `ABSENT`
- Ratification dependency: Greco World formation plus a compatible ratified Worlds Builder formation contract

This contract defines how an inquiry informed by the Greco lineage may become a candidate for an independently governed sibling World.

It is a provenance and formation contract—not a hierarchy, tenant-creation mechanism, franchise, deployment instruction, or authority transfer.

## Governing law

> The Greco Continuity World may originate, inspire, incubate, and support another World’s formation. It cannot confer that World’s authority or own its participants, governance, outcomes, memory, or local truth.

The binding [Worlds Doctrine](https://github.com/tonycamero/worlds-builder/blob/40e93f3023a57bfeeb3c06e6960770eb04f54a59/docs/canon/24_WORLDS_DOCTRINE.md) requires every World to remain sovereign, locally authoritative, identity-portable, and exit-capable. Cross-World coordination requires explicit linkage rather than inferred equivalence.

The [Greco Constitution](./CONSTITUTION.md) separately prohibits implementation evidence from modifying Greco Canon or Doctrine.

## Relationship topology

```text
Greco Continuity World
    |
    | inquiry, corpus lineage, convening, optional sponsorship
    v
Formation candidate
    |
    | independent consent, authority, assessment, and blueprint
    v
Sovereign sibling World
    |
    +---- explicit lineage link ----> Greco Continuity World
    |
    +---- governed Field Insight ---> Living Field projection
                                      X
                                  Greco Canon
```

The sibling is not a child authority, branch, tenant, chapter, deployment environment, or local instance of the Greco World.

## Required provenance relationships

The final storage model requires a ratified typed contract. Semantically it must preserve at least:

```text
localWorld.inspiredBy       = grecoContinuityWorld
localWorld.sourceLineage    = exact eligible corpus release and evidence bundle
localWorld.formationOrigin  = exact consented Greco/Emergence handoff
localWorld.authority        = independently established local stewards
localWorld.membership       = independently consented participants
```

These relationships mean:

### `inspiredBy`

The Greco World materially influenced the formation question or design exploration. It grants no governance, ownership, or doctrinal conformity.

### `sourceLineage`

The formation considered exact concepts, claims, passages, commentary, or field cases from a versioned eligible release. It does not assert that the local design reproduces Greco’s position or that Greco validates the design.

### `formationOrigin`

The candidate crossed from Greco inquiry into an explicitly consented formation process. It identifies the origin receipt, not ongoing authority.

### `authority`

The sibling’s authority arises only through its own legitimate local formation, roles, participants, and receipts.

### `membership`

Participants consent to the sibling independently. Greco World participation, site use, Nemo inquiry, Culture Wallet continuity, or Emergence participation does not create sibling membership.

## State machine

```text
INQUIRY
→ LOCAL_SCENARIO
→ CONSENTED_FORMATION_HANDOFF
→ FORMATION_CANDIDATE
→ ASSESSED_NOT_READY | ASSESSED_ELIGIBLE
→ LOCAL_AUTHORITY_PENDING
→ BLUEPRINT_CANDIDATE
→ INDEPENDENTLY_APPROVED
→ PERSISTED_WORLD
→ OPTIONAL_RUNTIME_ACTIVATION
```

Every arrow requires its own evidence. No state implies a later state.

### `INQUIRY`

- Ask Nemo and the Compendium support understanding.
- No private continuity, local authority, membership, or formation is implied.

### `LOCAL_SCENARIO`

- A person deliberately situates a question in a community or place.
- The scenario is a hypothesis, not a mandate or design.

### `CONSENTED_FORMATION_HANDOFF`

- The user approves the bounded information being transferred.
- The receiving formation process, intended use, retention, and commercial context are explicit.
- Handoff does not create continuity, membership, or a World by itself.

### `FORMATION_CANDIDATE`

- Candidate participants and possible local sponsors may be identified.
- Their authority, consent, and representativeness remain unproven until assessed.

### `ASSESSED_NOT_READY`

- Formation stops with durable reasons and the narrowest credible next condition.
- `NOT_READY` is not failure to sell; it is valid formation evidence.

### `ASSESSED_ELIGIBLE`

- Actual evidence supports continued intake and design.
- Eligibility is not local approval or persistence.

### `LOCAL_AUTHORITY_PENDING`

- A legitimate mandate, represented participants, stewardship, decision rights, and consent must be established.
- Greco or Emergence sponsorship cannot substitute for this authority.

### `BLUEPRINT_CANDIDATE`

- The candidate World has a positive purpose, organism binding, recurrence, participation, recognition, memory, belonging, exchange posture, projection boundary, and formation provenance.
- The blueprint uses the ratified Worlds Builder contract available at that time.

### `INDEPENDENTLY_APPROVED`

- Local stewards and required participants approve the exact blueprint version.
- Cross-World lineage terms and Greco relationship are visible and optional.

### `PERSISTED_WORLD`

- Worlds Builder creates the durable organism/World record through its authoritative formation path.
- Exact identity, stewardship, blueprint, authority map, source lineage, supersession, and formation receipt are recorded.

### `OPTIONAL_RUNTIME_ACTIVATION`

- A runtime fit-check and separate authorization may follow.
- Persistence does not imply deployment, exchange activation, or Scend capability fit.

## Minimum handoff record

The typed version should include fields equivalent to:

```ts
type GrecoSiblingFormationHandoff = {
  contractVersion: "v0.1-proposed";
  handoffId: string;
  traceId: string;
  idempotencyKey: string;
  status: "candidate" | "consented" | "withdrawn" | "expired";

  origin: {
    grecoWorldRef: string;
    inquiryRef: string;
    scenarioRef: string;
    corpusReleaseRef: string;
    evidenceBundleRefs: string[];
  };

  lineage: {
    inspiredBy: string[];
    conceptRefs: string[];
    claimRefs: string[];
    passageRefs: string[];
    continuityCommentaryRefs: string[];
  };

  consent: {
    subjectContinuityRef: string;
    consentReceiptId: string;
    sharedFields: string[];
    intendedAction: "begin_world_formation_assessment";
    downstreamScope: string[];
    grantedAt: string;
    expiresAt?: string;
    revocationRef?: string;
  };

  localCandidate: {
    localityRef?: string;
    proposedPurpose: string;
    affectedGroups: string[];
    proposedConveners: string[];
    authorityStatus: "individual_interest" | "candidate_sponsor" | "mandated_exploration";
    knownConstraints: string[];
  };

  independenceAssertions: {
    grecoConfersAuthority: false;
    grecoCreatesMembership: false;
    grecoOwnsLocalTruth: false;
    sourceLineageProvesFeasibility: false;
    fieldEvidenceMayRewriteCanon: false;
  };
};
```

This shape is illustrative. It MUST NOT be published as a shared runtime type until reconciled with current Worlds Builder identity, consent, formation, and event/receipt contracts.

## Independent formation requirements

Each sibling must independently earn:

### Organism and purpose

- positive constitutional purpose and explicit non-purpose;
- real organism anchors beyond a content theme or market;
- identified beneficiaries and affected parties;
- recurrence and off-device reality.

### Authority

- legitimate local sponsors and stewards;
- decision rights, scope, limits, succession, and removal;
- represented affected participants;
- no authority inferred from Greco lineage or platform access.

### Belonging

- entry, membership, return, suspension, and exit rules;
- explicit participant consent;
- participant-owned portable identity;
- no cross-World reputation or automatic membership.

### Participation and recognition

- recurring meaningful acts;
- observable recognition referents;
- obligations and accountability;
- prohibitions on attention, popularity, or speculative value standing in for contribution.

### Memory and privacy

- what must persist, may persist, remain ephemeral, and never become a score;
- visibility, retention, export, revocation, deletion, and correction;
- separation of public Aether truth and private participant continuity.

### Governance and safety

- decision, amendment, dispute, incident, suspension, and stop processes;
- legal, tax, accounting, consumer, employment, accessibility, privacy, and operational questions routed to appropriate review;
- rollback and wind-down capability.

### Exchange and infrastructure

- explicit exchange posture;
- basis of issue, obligations, redemption, limits, settlement, and default if exchange is active;
- technology-independent institutional design;
- demonstrated capability fit before selecting Scend or another runtime;
- exact authorization before activation.

## Formation receipts

The eventual ratified seam must produce or reference at least:

1. inquiry-to-scenario intent record;
2. consented handoff receipt;
3. formation assessment and `NOT_READY` or eligibility result;
4. local mandate/authority evidence;
5. exact blueprint version and approval receipt;
6. authenticated steward and organism identity binding;
7. persisted blueprint/World formation receipt;
8. explicit cross-World lineage link receipt;
9. optional runtime fit, deployment, and activation receipts;
10. later field-observation and publication decisions.

An event that records an attempt is not an authority receipt. A receipt must identify the authority that accepted, blocked, confirmed, or settled the exact transition.

## Sovereignty invariants

The contract MUST fail closed if any proposed implementation implies:

- `parentWorldId` as an authority relationship;
- inherited Greco stewardship inside the sibling;
- automatic participant import;
- shared membership or permissions without independent consent;
- Greco Canon as the sibling constitution;
- cross-World role or recognition equivalence;
- a global trust or reputation conclusion;
- irreversible dependence on Greco, Nemo, Culture Wallet, Worlds Builder, Scend, or another platform;
- a deployment before independent formation;
- Living Field results modifying Greco Canon or Doctrine.

## Permitted explicit linkages after formation

A sibling MAY choose to maintain:

- attribution and source-lineage links;
- a voluntary liaison relationship;
- shared learning sessions or publications;
- federated discovery and public capability assertions;
- standards or interoperability agreements;
- independently consented participant invitations;
- bounded field evidence contributions;
- reciprocal support or service agreements.

Each linkage requires an explicit owner, purpose, scope, visibility, revocation/exit path, and receipt.

## Field learning return

Sibling observations return through a proposal path:

```text
sibling observation
→ local review and consent
→ bounded Field Insight proposal
→ Greco rights/privacy and publication review
→ Aether Living Field projection
→ optional Continuity Commentary or new research question
```

The return path cannot target Greco Canon or Doctrine mutation. A later researcher may use the Field Insight as evidence for a separately attributed scholarly claim, but corpus classification remains governed by corpus evidence.

## Stop conditions

Stop or regress when:

- the user did not consent to formation handoff;
- the convener lacks a legitimate mandate;
- affected participants are excluded;
- the proposed organism is only a product, funnel, brand, or content theme;
- recurrence or real-world participation is absent;
- membership, exit, governance, or memory rules are unresolved;
- lineage is being used to confer authority;
- infrastructure selection is driving institutional design;
- no safe rollback or wind-down exists;
- commercial pressure is shaping eligibility or evidence;
- the proposed linkage would make the sibling subordinate by default.

## Acceptance criteria for a future executable contract

- typed producer and consumer use the same versioned contract;
- consent is bound to claimant, scenario, artifact, action, downstream scope, freshness, and revocation;
- replay and duplicates are rejected through trace and idempotency controls;
- `NOT_READY`, blocked, expired, withdrawn, and revoked states are durable;
- formation cannot persist without authenticated steward/organism binding;
- lineage edges do not grant authority or membership;
- sibling authority and consent are independently verified;
- public/private projections remain separated;
- negative tests prove all sovereignty invariants;
- field evidence cannot write Canon or Doctrine;
- the full path is locally verified before any deployment claim.

## Non-claims

This document does not instantiate a handoff, define a ratified shared TypeScript contract, assign a World ID, establish local authority, form a sibling, provision infrastructure, or prove the current Worlds Builder runtime supports this complete seam.
