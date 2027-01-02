/* Public Edition 0.4.1 · Updated 2027 · Gateway Information Group LLC */
"use strict";

const DataContractReviewer = (() => {
  const VERSION = "0.4.1";
  const REFERENCE_TIME = "2026-12-01T12:00:00Z";
  const MAX_AGE_HOURS = 48;
  const cleanOrders = [
    { orderId: "ORDER-101", orderedAt: "2026-11-29T12:00:00Z" },
    { orderId: "ORDER-102", orderedAt: "2026-11-30T14:00:00Z" },
    { orderId: "ORDER-103", orderedAt: "2026-12-01T10:00:00Z" },
  ];
  const scenarios = {
    clean: cleanOrders,
    "key-errors": [
      { ...cleanOrders[0] },
      { ...cleanOrders[1], orderId: "ORDER-101" },
      { ...cleanOrders[2], orderId: "" },
    ],
    "stale-order": [
      { ...cleanOrders[0], orderedAt: "2026-11-29T11:59:59Z" },
      { ...cleanOrders[1] },
      { ...cleanOrders[2] },
    ],
    "privacy-warning": [
      { ...cleanOrders[0] },
      { ...cleanOrders[1], customerEmail: "order-contact@example.invalid" },
      { ...cleanOrders[2] },
    ],
  };

  function getSample(scenario) {
    if (typeof scenario !== "string" || !Object.hasOwn(scenarios, scenario)) {
      throw new RangeError("Unknown bundled order scenario.");
    }
    return scenarios[scenario].map((row) => ({ ...row }));
  }

  function evaluate(scenario, corrected = false) {
    const orders = getSample(scenario);
    if (corrected) {
      if (scenario === "clean") throw new RangeError("Select a problem scenario.");
      if (scenario === "key-errors") {
        orders[1].orderId = cleanOrders[1].orderId;
        orders[2].orderId = cleanOrders[2].orderId;
      }
      if (scenario === "stale-order") orders[0].orderedAt = cleanOrders[0].orderedAt;
      if (scenario === "privacy-warning") delete orders[1].customerEmail;
    }
    const findings = [];
    const missing = [];
    const stale = [];
    const unexpected = [];
    const ids = new Map();
    const now = Date.parse(REFERENCE_TIME);
    const maxAgeMs = MAX_AGE_HOURS * 60 * 60 * 1000;

    orders.forEach((order, index) => {
      const row = index + 1;
      if (order.orderId.trim() === "") {
        missing.push(row);
      } else {
        const matching = ids.get(order.orderId) || [];
        matching.push(row);
        ids.set(order.orderId, matching);
      }

      if (now - Date.parse(order.orderedAt) > maxAgeMs) {
        stale.push(row);
      }
      if (Object.hasOwn(order, "customerEmail")) {
        unexpected.push(row);
      }
    });

    const duplicate = Array.from(ids.values())
      .filter((rows) => rows.length > 1).flat().sort((a, b) => a - b);
    const rules = [
      { rule: "required-order-id", severity: "error", message: "An order is missing its ID.", rows: missing },
      { rule: "unique-order-id", severity: "error", message: "Multiple orders share the same ID.", rows: duplicate },
      { rule: "order-freshness", severity: "error", message: "An order is older than 48 hours at the fixed reference time.", rows: stale },
      { rule: "unexpected-contact-field", severity: "warning", message: "The customer-email field is outside the sample contract.", rows: unexpected },
    ];
    for (const rule of rules) {
      if (rule.rows.length > 0) {
        findings.push(rule);
      }
    }

    const errors = findings.filter(({ severity }) => severity === "error").length;
    const warnings = findings.length - errors;
    let outcome = "passed";
    if (errors > 0) {
      outcome = "failed";
    } else if (warnings > 0) {
      outcome = "review";
    }
    return {
      project: "Data Contract Monitor",
      version: VERSION,
      edition: "Public Edition",
      corrected,
      resolvedRules: corrected ? evaluate(scenario).findings.map(item => item.rule) : [],
      synthetic: true,
      scenario,
      referenceTimeUtc: REFERENCE_TIME,
      maxAgeHours: MAX_AGE_HOURS,
      rowsChecked: orders.length,
      outcome,
      errors,
      warnings,
      findings,
    };
  }

  function serializeReport(result) {
    return JSON.stringify(result, null, 2) + "\n";
  }

  const recorded = {
  "passing": {
    "project": "Data Contract Monitor",
    "version": "0.4.1",
    "captured_date": "2026-11-14",
    "input": "Generated fictional customer orders",
    "scenario": "good",
    "rows": 3,
    "status": "passed",
    "exit_code": 0,
    "findings": []
  },
  "failing": {
    "project": "Data Contract Monitor",
    "version": "0.4.1",
    "captured_date": "2026-11-14",
    "input": "Generated fictional customer orders",
    "scenario": "bad",
    "rows": 3,
    "status": "failed",
    "exit_code": 2,
    "findings": [
      {
        "severity": "critical",
        "rule_id": "column.nullable",
        "title": "Null values are not allowed",
        "column": "order_id",
        "affected_rows": 1
      },
      {
        "severity": "critical",
        "rule_id": "column.unique",
        "title": "Duplicate values violate uniqueness",
        "column": "order_id",
        "affected_rows": 2
      },
      {
        "severity": "error",
        "rule_id": "column.nullable",
        "title": "Null values are not allowed",
        "column": "customer_id",
        "affected_rows": 1
      },
      {
        "severity": "error",
        "rule_id": "dataset.null_ratio.customer_id_completeness",
        "title": "Null ratio exceeds the permitted threshold",
        "column": "customer_id",
        "affected_rows": 1
      },
      {
        "severity": "error",
        "rule_id": "column.maximum_age_hours",
        "title": "Data is older than the freshness requirement",
        "column": "order_date",
        "affected_rows": 1
      },
      {
        "severity": "error",
        "rule_id": "column.allowed_values",
        "title": "Values fall outside the approved set",
        "column": "status",
        "affected_rows": 1
      },
      {
        "severity": "error",
        "rule_id": "column.minimum",
        "title": "Values fall below the permitted minimum",
        "column": "total_amount",
        "affected_rows": 1
      },
      {
        "severity": "error",
        "rule_id": "column.type",
        "title": "Values do not match the expected type",
        "column": "customer_email",
        "affected_rows": 1
      },
      {
        "severity": "error",
        "rule_id": "column.type",
        "title": "Values do not match the expected type",
        "column": "order_date",
        "affected_rows": 1
      },
      {
        "severity": "error",
        "rule_id": "column.type",
        "title": "Values do not match the expected type",
        "column": "total_amount",
        "affected_rows": 1
      },
      {
        "severity": "warning",
        "rule_id": "privacy.unapproved_pii_signal",
        "title": "Potential sensitive field is not approved by the contract",
        "column": "customer_ssn",
        "affected_rows": 0
      },
      {
        "severity": "warning",
        "rule_id": "schema.extra_column",
        "title": "Unexpected column is present",
        "column": "customer_ssn",
        "affected_rows": 0
      }
    ]
  }
};
  function evidence(level) {
    if (!["all", "critical", "error", "warning"].includes(level)) throw new RangeError("Unknown severity.");
    const select = run => run.findings.filter(row => level === "all" || row.severity === level).map(row => ({ ...row }));
    return { passing: select(recorded.passing), failing: select(recorded.failing) };
  }
  return Object.freeze({ evaluate, getSample, serializeReport, evidence });
})();

if (typeof module !== "undefined" && module.exports) {
  module.exports = DataContractReviewer;
}

if (typeof document !== "undefined") {
  const scenario = document.getElementById("scenario");
  const run = document.getElementById("run-check");
  const download = document.getElementById("export-report");
  const summary = document.getElementById("summary");
  const downloadStatus = document.getElementById("download-status");
  const findings = document.getElementById("findings");
  const columns = document.getElementById("sample-columns");
  const rows = document.getElementById("sample-rows");
  const outcomeLabels = { passed: "Passed", failed: "Failed", review: "Needs review" };
  let currentReport = null;
  const fix = document.getElementById("apply-fix");
  const comparison = document.getElementById("comparison");
  const filter = document.getElementById("evidence-filter");
  function showEvidence() {
    const data = DataContractReviewer.evidence(filter.value);
    document.getElementById("evidence-count").textContent =
      "Matching findings in the passing run · " + data.passing.length + "   |   Failing run · " + data.failing.length;
    const entries = data.failing.map(item => {
      const li = document.createElement("li");
      li.append(cell("strong", item.column + " · " + item.severity), cell("p", item.title),
        cell("small", item.rule_id + " · " + (item.affected_rows ? "Rows affected " + item.affected_rows : "Field-level warning")));
      return li;
    });
    document.getElementById("evidence-list").replaceChildren(...entries);
  }
  filter.addEventListener("change", showEvidence);
  showEvidence();

  function cell(tag, text) {
    const element = document.createElement(tag);
    element.textContent = text;
    return element;
  }

  function renderScenario(corrected = false) {
    fix.disabled = true;
    comparison.textContent = "Run a problem scenario to compare it with corrected orders.";
    currentReport = null;
    download.disabled = true;
    summary.textContent = "Choose a scenario, then run checks.";
    delete summary.dataset.outcome;
    downloadStatus.textContent = "";
    findings.replaceChildren(cell("li", "Run checks to see the results here."));

    const sample = DataContractReviewer.getSample(corrected === true ? "clean" : scenario.value);
    document.getElementById("selected-scenario").textContent = "Selected order scenario: " + scenario.selectedOptions[0].textContent;
    const includeCustomerEmail = sample.some((order) => Object.hasOwn(order, "customerEmail"));
    const labels = ["Row", "Order ID", "Ordered at (UTC)"];
    if (includeCustomerEmail) {
      labels.push("Customer email (synthetic)");
    }
    columns.replaceChildren(...labels.map((label) => {
      const heading = cell("th", label);
      heading.scope = "col";
      return heading;
    }));

    const inputRows = sample.map((order, index) => {
      const tr = document.createElement("tr");
      const heading = cell("th", index + 1);
      heading.scope = "row";
      tr.append(heading, cell("td", order.orderId || "Missing"), cell("td", order.orderedAt));
      if (includeCustomerEmail) {
        tr.append(cell("td", order.customerEmail || "Field absent"));
      }
      return tr;
    });
    rows.replaceChildren(...inputRows);
  }

  function runChecks(corrected = false) {
    renderScenario(corrected);
    currentReport = DataContractReviewer.evaluate(scenario.value, corrected);
    fix.disabled = corrected || !currentReport.findings.length;
    const actions = {
      clean: "The oldest order is exactly at the 48-hour limit.",
      "key-errors": "Restore distinct IDs on rows 2 and 3.",
      "stale-order": "Move the first order forward one second to the freshness limit.",
      "privacy-warning": "Remove the contact field from row 2."
    };
    comparison.textContent = (corrected ? "Corrected sample · Rules resolved " +
      currentReport.resolvedRules.length + ". " : "") + actions[scenario.value] +
      (corrected ? " Run checks again to restore the original sample." : "");
    const { outcome, rowsChecked, errors, warnings } = currentReport;
    summary.textContent = outcomeLabels[outcome] + ". Rows checked: " + rowsChecked +
      ". Error rules: " + errors + ". Warning rules: " + warnings + ".";
    summary.dataset.outcome = outcome;
    const items = currentReport.findings.map((finding) => {
      const label = finding.severity === "error" ? "Error" : "Warning";
      return cell("li", label + ". " + finding.message + " Affected rows: " + finding.rows.join(", ") + ".");
    });
    if (items.length === 0) {
      items.push(cell("li", "No findings for this scenario."));
    }
    findings.replaceChildren(...items);
    download.disabled = false;
    downloadStatus.textContent = "";
  }

  function downloadReport() {
    if (!currentReport || currentReport.scenario !== scenario.value) {
      return;
    }
    const json = DataContractReviewer.serializeReport(currentReport);
    const url = URL.createObjectURL(new Blob([json], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "data-contract-monitor-" + currentReport.scenario + (currentReport.corrected ? "-corrected" : "") + "-report.json";
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    downloadStatus.textContent = "JSON report download requested.";
  }

  scenario.addEventListener("change", () => renderScenario());
  run.addEventListener("click", () => runChecks());
  fix.addEventListener("click", () => {
    if (currentReport && currentReport.scenario === scenario.value && currentReport.findings.length) runChecks(true);
  });
  download.addEventListener("click", downloadReport);
  renderScenario();
}
