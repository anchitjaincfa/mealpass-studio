# SupperPass

SupperPass is an economics-first launch studio for prepaid restaurant meal memberships. It turns one signature dish into a transparent pass price, a customer offer, a counter-staff redemption flow, and an honest view of who bought.

## Live demo flow

1. Tune the meal, unit cost, duration, capacity, utilization, and target discount.
2. Inspect lower-use, expected, and full-redemption contribution scenarios.
3. Edit the offer and complete the clearly labeled demo checkout.
4. Redeem code `PIE-638`, try the duplicate, then advance to the next Friday.
5. Review new-to-file, lapsed, occasional, and regular segments with visible rules.
6. Copy deterministic launch templates and reset the demo at any time.

## Trust model

- Pricing is floored against **100% redemption**, never assumed breakage.
- Cash collected, unredeemed pass value, fulfillment cost, and contribution are distinct.
- Customer segments are descriptive and never presented as causal incrementality.
- The prototype takes no payments, stores no real PII, and connects to no POS.
- Operators must review applicable gift-card, stored-value, expiration, tax, and unclaimed-property requirements.

## Stack

Next.js 15, React 19, TypeScript, localStorage demo persistence, Vitest, and GitHub Actions. No API keys or paid services are required.

## Local commands

```bash
npm install
npm run typecheck
npm test
npm run build
```

See [docs/reviews](docs/reviews) for the Claude review trail.
