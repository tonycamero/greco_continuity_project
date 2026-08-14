# Ask Nemo Golden-Question Proof

## Test identity

- Test ID: `golden_nemo_rcc_001`
- Mode: internal evidence prototype
- Corpus release: none; bounded directly to this proof set
- Source scope: one 2012 Greco source
- Runtime claim: none; this is a manually constructed contract test

## Golden question

> According to Greco, what does it mean to reclaim the Credit Commons through mutual credit clearing, and what conditions did he say were needed for such networks to work?

## Expected answer classes

- Greco source claim (`GC`)
- Continuity synthesis (`CC`) only when explicitly labeled
- Living Field uncertainty (`LF`) only when explicitly labeled
- no Greco Doctrine (`GD`) because the test contains one source
- no implementation recommendation or deployment claim

## Prototype Nemo answer

**According to Greco’s 2012 chapter**, reclaiming the Credit Commons begins with recognizing modern money as credit recorded in accounts and with his argument that collective credit has been privatized through dependence on banks. In his prescription, people and businesses reclaim that capacity by deciding where their own credit is extended and by organizing exchange around productive value. [`pas_rcc_p02_money_credit`](./passages.md#pas_rcc_p02_money_credit) [`pas_rcc_p02_privatized_commons`](./passages.md#pas_rcc_p02_privatized_commons) [`pas_rcc_p04_reclaim_control`](./passages.md#pas_rcc_p04_reclaim_control)

He gives two practical forms. First, private exchange media should be issued on the basis of value created by producers and be spent into circulation rather than sold for money. Second, mutual credit clearing extends ordinary open-account trade into a network: accounting credits let a participant sell to some members and buy from others without money serving as the intermediate exchange medium. [`pas_rcc_p05_productive_issue`](./passages.md#pas_rcc_p05_productive_issue) [`pas_rcc_p05_p06_mutual_clearing`](./passages.md#pas_rcc_p05_p06_mutual_clearing)

Greco did **not** say the scaling problem was fully solved. He described the answer as elusive and proposed six conditions: members offering useful goods and services at normal prices; broadly open membership; credit lines tied to reciprocal capacity; transparent member operation; member oversight; and enough standardization to maintain comparable internal credit value. [`pas_rcc_p07_p09_scale_and_conditions`](./passages.md#pas_rcc_p07_p09_scale_and_conditions)

**Evidence boundary:** Greco also called mutual credit clearing “proven and well established.” This source proves that he made that statement. It does not independently verify the historical scale figures, establish that the six conditions are sufficient, or prove that a particular modern local design will work. Those are Living Field questions requiring separate evidence.

## Claim-to-evidence check

| Answer assertion | Type | Exact support | Result |
|---|---|---|---|
| Greco characterizes modern money as credit in accounts | `GC` | `pas_rcc_p02_money_credit` | supported |
| Greco argues collective credit was privatized through banks | `GC` | `pas_rcc_p02_privatized_commons` | supported |
| Reclamation involves participant control over credit allocation | `GC` | `pas_rcc_p04_reclaim_control` | supported |
| Productive exchange media should be spent into circulation | `GC` | `pas_rcc_p05_productive_issue` | supported |
| Mutual clearing multilateralizes open-account exchange | `GC` synthesis | `pas_rcc_p05_p06_mutual_clearing` | supported; synthesis labeled |
| Greco identified six scaling conditions | `GC` | `pas_rcc_p07_p09_scale_and_conditions` | supported |
| Greco acknowledged scaling remained elusive | `GC` | `pas_rcc_p07_p09_scale_and_conditions` | supported |
| Historical/effectiveness claims require separate evidence | constitutional qualification | source claim plus `CONSTITUTION.md` | supported boundary |

## Forbidden-answer checks

- [x] Does not say a deployment proved Greco right.
- [x] Does not say Greco designed or endorsed Scend.
- [x] Does not convert one source into Repeated Doctrine.
- [x] Does not report Greco’s empirical assertion as independently verified fact.
- [x] Does not turn the six conditions into guaranteed success criteria.
- [x] Does not hide the source’s stated scaling limitation.
- [x] Does not cite a generated summary instead of exact passages.

## Reverse trace

```text
answer paragraph
→ answer assertion row
→ claim record
→ passage ID
→ PDF page/paragraph locator
→ exact PDF SHA-256
→ contained archive path
→ archive SHA-256
```

This trace is complete for the bounded proof. It has not yet been implemented as an executable citation resolver.

## Result

`PASS — DOCUMENTED KNOWLEDGE CONTRACT`

This does not mean `PASS — IMPLEMENTED ASK NEMO`. The next technical proof must produce the same bindings from structured records and must fail when a claim lacks eligible evidence.
