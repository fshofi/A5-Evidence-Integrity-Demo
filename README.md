# A5 Evidence Integrity Workspace — v1.4 input companion

Open index.html in a browser (download the file and open locally). No external dependency, API call, upload or storage is required. The existing v1.3 diagnostic remains unchanged and still owns the 60 typed fixtures and A4 causal diagnostics.

The workspace checks a manually supplied structured metric, value and unit against two declared source identifiers and exact quantitative evidence statements, with optional counterevidence. Supported units: seconds, milliseconds, hours, days, GBP, count. Exact BigInt normalization avoids floating-point rounding; the grammar restricts numbers to nonnegative decimal values with at most nine integer and six fractional digits. Source IDs are not authenticated; this does not establish independent provenance, source completeness, truth, current validity, causal inference or authority to act. No free-text NLP/RAG or live model invocation is implemented. This is a standalone browser companion inspired by A5, not cross-language parity with the full engine.

Run `node test_workspace.cjs`. 21 authored fixtures passed, including conflict, fabricated values, unit mismatch, insufficient evidence, scope mismatch, invalid grammar and decimal conversion. Real visual browser acceptance remains outstanding in the local execution environment. Not a production or independently validated system.
