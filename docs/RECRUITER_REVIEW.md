# Recruiter and Hiring-Team Review

## Fast path

Open the [Public Edition 0.4.1 ZIP](https://github.com/Jnapier2/data-contract-monitor/releases/download/public-edition-v0.4.1/Data-Contract-Monitor-Public-Edition-0.4.1.zip) · [Release notes and checksum](https://github.com/Jnapier2/data-contract-monitor/releases/tag/public-edition-v0.4.1)

Extract the files and open `index.html`. Check the sample with duplicate and missing IDs. Compare the row numbers with the order table, correct the sample and run the check again. The updated JSON shows which rules cleared.

For a broader example, filter the [recorded findings](https://github.com/Jnapier2/data-contract-monitor/releases/tag/v0.4.1-reviewer-demo) by severity in the Public Edition. A privacy warning can flag an entire field even when it identifies no individual rows.

## Historical v0.3.4 evidence

The v0.3.4 application and its dependency locks are retained for historical inspection. See the [README's advisories and SQLite guidance](../README.md#inspect-validation-evidence). Start with the offline report above.

The historical [qualification report](../VERIFICATION_REPORT.md), [dated package receipt](https://github.com/Jnapier2/data-contract-monitor/releases/download/v0.3.4/Data_Contract_Monitor_v0.3.4_Verification_Receipt.json), and [successful tag build](https://github.com/Jnapier2/data-contract-monitor/actions/runs/33491012915) record separate checks. The receipt covers package identity and static Windows checks. Native Windows acceptance is tracked separately.

## What to evaluate

| Evidence | Capability shown |
|---|---|
| YAML contract | Data modeling and clear operational requirements |
| Shared rule engine | Maintainable API and domain design |
| HTML/JSON/JUnit/SARIF | Human and CI integration |
| Drift baseline | Change control and downstream-risk awareness |
| Privacy-safe profile | Security and data-governance judgment |
| TypeScript dashboard | Accessible product interface |
| FastAPI endpoints | Service design and input boundaries |
| GitHub Action and workflows | CI/CD readiness |
| Tests, qualification scope, and dated receipts | Inspectable checks and transparent limits |
| Manifest and diagnostics | Defensive release engineering |

## Inspect the examples and checks

The offline reports use fictional records. For source-level review, open the [sample report screenshot](assets/sample-report.png), [example contracts and data](../examples/), and [validation tests](../tests/).
