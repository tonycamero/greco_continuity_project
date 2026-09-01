# Contributor and Authority State

## Status

This is a bounded working register for current relationship and contribution signals. It is not a membership list, authority ledger, consent ledger, rights record, or Greco Canon/Doctrine source. The machine-readable register is [`docs/contributor-state.json`](./contributor-state.json).

The governing principle is:

> Everyone may contribute signal. Not everyone contributes authority.

## Separate state axes

| Axis | What it records | What it does not mean |
|---|---|---|
| Relationship stage | State of the relationship or contact | Not consent, membership, or authority |
| Contribution signal | An offer, public interaction, source, critique, recollection, hypothesis, implementation observation, related work, or question | Not a Claim and not an authoritative interpretation |
| Authority status | Whether a bounded authority grant exists | No grant is implied by role, family, proximity, fame, or contribution |
| Contact verification | Whether identity and route are confirmed | Not permission to use or publish a person’s material |
| Consent / opt-in | Whether a person accepted a stated action and scope | Not editorial, rights, formation, or deployment authority |
| Public interaction | A public post, comment, announcement, or other observable interaction | Not endorsement or private relationship depth |
| Follow-up need | The next evidence or human action required | Not an automated outreach instruction |

These fields must remain independent in any future app or service contract. The existing Relationship OS app is not redesigned in this pass; the separate register prevents ambiguous legacy columns from carrying more meaning than they can safely represent.

## Current named signals

| Person | Relationship / signal state | Authority status | Consent / contact boundary |
|---|---|---|---|
| Ken Richings | Active collaborator / continuity stakeholder; continuity document signal | `NO_AUTHORITY_GRANT` | Identity/role, custody, permissions, and any future decision role require confirmation |
| Paul Greco | Family / continuity stakeholder | `NO_AUTHORITY_GRANT` | Family relationship is not editorial or rights authority; consent not recorded |
| Peter LaRochelle | Active relationship in current context; legacy app seed remains `Research` | `NO_AUTHORITY_GRANT` | Verify before changing the app seed or making a contribution ask |
| Prof. Lubo Jankovic | Public willingness to contribute; direct Thomas relationship; possible lineage/domain contributor candidate | `NO_AUTHORITY_GRANT` | Public willingness is not formal opt-in or authority; exact source pending |
| Michel Rauchs | Source-grounded public contribution; contributor candidate | `NO_AUTHORITY_GRANT` | Register exact source and rights basis before use |
| John G. Root Jr. | Practitioner/network contributor candidate | `NO_AUTHORITY_GRANT` | Any practice evidence must be bounded, attributed, and consented |
| Hubertus | Critic/contributor signal | `NO_AUTHORITY_GRANT` | Exact public interaction/source pending |
| Jens Martignoni | Continuity participation interest | `NO_AUTHORITY_GRANT` | Offer explicit opt-in and withdrawal terms; no membership inferred |

Older pending/comment-history signals (Martin K., Steve, Reed Kinney / Mark Kinney, Mike Aldana, EddieC, and others) remain research leads only. They are not upgraded by appearance in the register.

## Candidate authority scope

Any future authority proposal must be represented as a candidate scope before adjudication:

```text
World
→ domain
→ authority type
→ evidence basis
→ issuer
→ validity period
→ revocation state
```

The current register contains candidate descriptions for possible contribution/review domains, but every issuer is null, every validity period is null, and every record is explicitly `NO_AUTHORITY_GRANT`. A candidate scope cannot authorize Canon, Doctrine, archive custody, rights clearance, publication, World formation, membership, deployment, or a person’s speech for them.

## Evidence and update rules

1. Preserve the exact source or interaction before changing a relationship state.
2. Record an offer as a contribution signal first; create a Claim only through the knowledge/evidence workflow.
3. Keep contact verification and consent separate. A public interaction is not consent to reuse.
4. Never infer authority from family relationship, collaboration, public visibility, direct contact with Thomas, or technical implementation.
5. Keep field evidence and related work below the constitutional boundary; neither can become Greco Canon or Doctrine automatically.
6. Use the existing app for human-gated relationship operations; this register is the bounded continuity-state extension, not a new runtime.

## Non-claims

- No person listed here has been granted authority.
- No contribution signal is Greco Canon or Doctrine.
- No relationship stage is membership, consent, endorsement, or rights clearance.
- No public deployment of the Relationship OS is proven by this register.
