# Data Contract Monitor · Public Edition 0.4.1

An analyst can check a batch of fictional orders, see which rows break a rule and test a correction before a report goes out.

Extract the entire ZIP and open **index.html** in a browser with JavaScript enabled. Keep the files together. No account, installation or internet connection is needed.

## Try a correction

1. Select **Missing and duplicate order IDs** and run the checks. Compare the affected rows with the orders table.
2. Select **Correct sample and recheck**. The example restores distinct IDs, evaluates the revised orders and shows which rules cleared. Download the JSON report to inspect the outcome without the order values.
3. Try the stale order. A one-second change puts it exactly at the example’s 48-hour limit. Select **Run checks** again to restore the original input.

## Inspect the wider check

Filter the recorded findings by severity. Compare [passing.json](passing.json) with [failing.json](failing.json). These records come from separate synthetic runs of Data Contract Monitor 0.4.1 on November 14, 2026. They cover additional columns and rules. A finding is a rule result, so one row can trigger more than one finding.

The offline tool evaluates bundled examples only. It does not ingest files, retain history after reload or run the full service. The correction changes only the example in this tab.

See LICENSE and NOTICE for terms and attribution.
