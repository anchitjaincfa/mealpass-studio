# Claude review 02: domain design

**Initial verdict:** NO-GO

Findings: the first margin floor used expected utilization; charm rounding could undercut floors above $399; invalid percentages and quantities were not rejected; the lower-use scenario could exceed expected use; and full-use savings, gross cash, fulfillment exposure, and deferred revenue were conflated.

**Disposition:** Pricing now uses a 100%-redemption margin floor, rounds upward, validates every boundary, marks infeasible offers explicitly, separates gross/net cash from maximum fulfillment cost and deferred revenue, and returns Unknown when visit recency is unavailable. Unit tests cover these corrections.
