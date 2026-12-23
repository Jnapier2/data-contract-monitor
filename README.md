# Data Contract Monitor

**Interactive Reviewer Edition 1.0.1** helps reviewers see how explicit data rules can catch problems before fictional order data reaches a downstream report.

## Open on Windows

Extract the entire ZIP and open **index.html** in a JavaScript-enabled browser. Keep the extracted files together. The bundled examples run locally without an installation, account, or internet connection.

## Try three comparisons

1. Run **Clean orders**. All three rows pass, including the row exactly at the 48-hour freshness limit.
2. Run **Missing and duplicate order IDs**. Compare the findings with the input table. The duplicate rule points to both affected rows.
3. Run **Order outside the freshness window** and **Unexpected contact field**. The stale order fails. The unexpected field produces a review warning. Download the JSON report to inspect the current outcome and affected row numbers.

The demonstration uses a fixed reference time and synthetic inputs. The exported report omits raw row values. It does not accept user data, connect to live systems, or implement the production application's service and reporting interfaces.

## Changes in 1.0.1

The version notice is easier to read. Narrow screens show the full selected scenario below the controls. The order examples and validation rules are unchanged.

## Rights

Copyright © 2026 Gateway Information Group LLC. The included LICENSE and NOTICE give redistribution terms.
