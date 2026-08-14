# Stop-Safe Checkpoint — 2026-08-14

## Checkpoint purpose

This checkpoint makes the current Greco Continuity framework and Credit Commons proofs recoverable without advancing editorial authority, public release, ADR acceptance, or World formation.

- Checkpoint branch: `codex/greco-preformation-checkpoint`
- Checkpoint status: `COMPLETE — REMOTE CHECKPOINT VERIFIED`
- Governing phase: pre-formation
- First resume action: resolve the named `E3` editorial and rights blockers, then adjudicate ADR-0001 readiness

## Durable project state

| Item | State |
|---|---|
| Development framework | documented in `/docs` |
| Constitution | `ADOPTED` |
| ADR-0001 | `PROPOSED`; not ready for acceptance |
| ADR-0002 | `ACCEPTED — SEMANTIC ARCHITECTURE ONLY` |
| Greco semantic World recognition | adopted |
| Greco organism assessment | not performed |
| Greco World ID | unassigned |
| Greco persistence/witness/activation | absent |
| Slice 001 | documented bounded source-to-answer proof at `E3` |
| Slice 002 | local executable contract fixture; 21 tests passed |
| Slice 002 terminal state | synthetic `FORMATION_CANDIDATE` |
| Public release | blocked at `E3` |
| Aether projection | candidate record only; no namespace or runtime projection |
| Real Nemo traversal | not implemented |
| Real identity-bound consent | not exercised |
| Local or sibling World authority | absent |
| Deployment or exchange | absent |

## Reproducible proof

From the repository root:

```bash
node docs/proofs/credit-commons-slice-002/run-proof.mjs
```

Expected summary:

```text
result: PASS_EXECUTABLE_PREFORMATION_CONTRACT_FIXTURE
tests: 21
terminal_state: FORMATION_CANDIDATE
public_release: BLOCKED_E3
hard_stop_preserved: true
```

The proof consumes committed Slice 001 records. It does not require the local archive ZIPs.

## Source custody

The two received archive containers remain local, immutable, and excluded from Git. Their exact sizes, hashes, validation status, and recovery rules are in the [Archive Custody Manifest](./archives/README.md).

External/off-machine backup of those archive bytes has not been verified. A future operator must not infer backup from this Git checkpoint.

## Architectural dependency

The exact Worlds Builder commit, source paths, hashes, and binding/nonbinding classifications used by this framework are frozen in the [Worlds Builder Source Pin](./WORLDS_BUILDER_SOURCE_PIN.md).

## ADR position

The [ADR-0001 Readiness Assessment](./decisions/ADR-0001-READINESS-2026-08-14.md) concludes `NOT READY FOR ACCEPTANCE`. The current blockers are:

1. named editorial adjudication;
2. rights/publication clearance;
3. ratified Greco→Aether and Greco/Emergence→sibling contracts;
4. independent adversarial review.

## Worktree boundaries

The checkpoint commit includes only the Greco framework, proof, manifest, pin, and repository overview artifacts.

The following local work is explicitly unrelated and MUST remain unstaged:

- `app/data/profile-signals.json`;
- `book/PROLOGUE_CANON_SOURCE.md.pdf`;
- any other `book/` content;
- the archive ZIP binaries and Windows `:Zone.Identifier` streams.

## Validation contract

Before declaring this checkpoint complete:

1. run the Slice 002 verifier;
2. parse both proof JSON records;
3. check all repository-local Markdown links;
4. verify the pinned Worlds Builder tracked bytes against their recorded hashes;
5. verify both local archive hashes against the custody manifest;
6. check trailing whitespace and `git diff --check`;
7. inspect the staged file list and staged diff;
8. confirm prohibited local artifacts are not staged;
9. commit and push the checkpoint branch;
10. confirm local `HEAD` equals `origin/codex/greco-preformation-checkpoint`.

## Local verification result

The complete local contract was run on 2026-08-14:

- Slice 002: `21/21 PASS`;
- terminal state: `FORMATION_CANDIDATE`;
- public release: `BLOCKED_E3`;
- proof JSON files: valid;
- Markdown files checked: 37;
- broken repository-local links: 0;
- trailing whitespace findings: 0;
- archive hashes: matched this manifest;
- pinned Worlds Builder committed-file hashes: matched this pin;
- archive ZIP and `:Zone.Identifier` ignore rules: verified;
- `git diff --check`: passed.

The scoped checkpoint was committed and pushed to `origin/codex/greco-preformation-checkpoint`. Local and remote branch identity was verified after the final checkpoint receipt update.

## Resume sequence

When the project resumes:

```text
verify checkpoint
→ confirm archive custody availability
→ confirm or supersede Worlds Builder source pin
→ resolve editorial and rights blockers
→ decide cross-repository contracts
→ conduct independent adversarial review
→ adjudicate ADR-0001
→ assess Greco organism formation
→ STOP before persistence unless separately authorized
```

No later stage should be inferred from the existence of this checkpoint.
