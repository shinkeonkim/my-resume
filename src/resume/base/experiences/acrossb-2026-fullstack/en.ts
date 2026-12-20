import type { DetailItem } from '../../types'

export const details: DetailItem[] = [
  {
    content: 'Vietnam 3PL Vendor WMS Integration — Built from Scratch and Launched',
    period: '2026.10 ~ 2026.12',
    impact:
      'Integration completed 7 weeks after hand-over · batch outbound requests 30–34s → 10–16s · zero stockouts or delays after launch',
    subContents: [
      'Connected inventory, inbound, B2C/B2B outbound and shipment tracking through a connector design that barely touched existing services',
      'Redesigned outbound so labels are issued only after warehouse allocation is confirmed, removing marketplace-penalty risk from out-of-stock labels',
      'Prevented duplicate B2B outbound creation under concurrent requests; wired vendor call results into logs, dashboards and alerts to catch and fix production issues same-day',
      'Found that the vendor rejected addresses without a ward and moved address input to 3 levels; auto-reapproved recalled orders once stock returned',
      'Pre-launch load check: 1,002 B2C orders registered at the vendor warehouse in 14 minutes with no errors',
    ],
  },
  {
    content: 'Root-cause Fixes for Production Incidents',
    period: '2026.09 ~ 2026.12',
    impact:
      'UI crashes 2,000+/30 days → 0 · HTTP 500s 554 → 0 · verification email delay 17–20 min → 0.1s',
    subContents: [
      'Blocked browser auto-translation crashes across all frontend apps',
      'Removed 500 errors on large-customer queries (now 0.3s); cut inventory/order backfill lag from up to 2h24m to 1–2 min',
      'Isolated verification emails from bulk notifications with a dedicated queue',
      'Traced SQS message loss during deploys to consumers starting before the app was ready, and fixed 4 services sharing the pattern',
    ],
  },
  {
    content: 'Address Validation at Order Intake',
    period: '2026.09 ~ 2026.10',
    impact:
      'Moved address errors (94% of label failures) to intake · 89% of blocked orders fixed within ~2 minutes',
    subContents: [
      'Cross-checked postal code and state on Excel upload and address edits, blocking shipment of invalid orders',
      'Added per-country state dropdowns and country-code autofill to the upload template',
    ],
  },
  {
    content: 'Warehouse Product Auto-sync — Repair and Expansion',
    period: '2026.12',
    impact: 'Restored an auto-sync that never ran after release · no manual product registration for new warehouses',
    subContents: [
      'Added the missing event rule, backfilled empty links, and extended sync to overseas warehouses outside the existing flow',
    ],
  },
  {
    content: 'Operator / CS Tooling, Alerts and Ops Support',
    period: '2026.10 ~ 2026.12',
    impact:
      'Removed alerts that silently showed "0" · proposed a review-time check that caught all usage-increasing PRs with no false positives',
    subContents: [
      'Shipping-anomaly alerts: explicit lookup failures, removed the 10k cap, grouped per customer with owner mentions',
      'Packing videos in the order view, a rule action that delays only work start, SKU-level product/inventory issues',
      'Built an initial external-WMS usage dashboard; cut repeated list lookups in the WMS Q&A Slack bot from 13 to 1',
    ],
  },
]
