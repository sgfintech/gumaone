# Investor source of truth

The single set of facts that the pitch deck, guma.one/investors and every investor document must agree with. Change a number here first, then in each asset. Last updated 19 December 2026.

Deck: `D:\All Apps\gumakart files\GumaKart Pitch Deck ₱5M Pre-Seed (Dec 2026).pptx`

## Story

- **Lead:** GumaKart turns a chat into a paid, delivered order: it answers the buyer, checks that the payment really arrived and books the rider.
- **Vision:** GUMA OS, with GumaKart as the front door. The other tools are the expansion, funded by evidence, not by this round.
- **Why this order:** the founder-pack board (18 December 2026) funded only the narrow loop, on condition of pilot proof.

## Traction

None to report yet: no seller counts, orders or revenue. Do not imply any.

## Pricing (decided 18 December 2026)

| Plan | Price | What it gives |
| --- | ---: | --- |
| Free | ₱0 | Shop link, orders, COD and direct GCash/Maya, no fee on money the seller collects |
| Pro | ₱199 a month | Automatic payment checks (GumaPay) and courier booking; 0% platform fee on online payments |
| Advance | ₱399 a month | Helper accounts and volume for 150+ orders a month; 0% platform fee |

- Online-paid orders on Free: 2.5% + ₱5, plus the gateway fee at cost.
- Founding offer: Pro free for 3 months, then ₱199 locked for 12 months, first 100 Central Luzon sellers, until 31 March 2027.
- Billing stays off until payment matching and courier booking are proven with pilots.
- `packages/plans/src/catalog.ts` in GumaKart still drafts ₱499 / ₱999: change it before billing opens.

## Targets

- 10 pilot sellers on the full loop in months 1 to 3.
- 150 merchants by month 6, 500 by month 9, 1,000 active merchants by month 12 (12 to 14 months of runway).
- ₱1.8B a year in order value by year 3, base case (10,000 merchants × ₱15,000 a month).

## Projections (company estimates, not results)

Model: `docs/investor/model.mjs`. Costs are the November 2026 estimate and have not been checked by `/founder-cfo`.

| ₱M revenue | Year 1 (2027) | Year 2 (2028) | Year 3 (2029) |
| --- | ---: | ---: | ---: |
| Conservative | 0.18 | 1.81 | 7.00 |
| **Base** | **0.43** | **4.18** | **15.9** |
| Upside (with BayanGo delivery margin) | 1.51 | 11.4 | 39.9 |
| Costs | 5 | 16 | 24 |

Base-case assumptions:

- 450 / 3,000 / 10,000 average active merchants.
- ₱15,000 GMV per merchant per month, ₱600 average order (25 orders).
- 10% / 25% / 35% on paid plans, mixed 80% Pro and 20% Advance (₱239 average).
- Billing on for 6 months of year 1.
- 15% of Free-plan orders paid online (₱75 a merchant a month).
- Upside adds a ₱20 margin on 40% of orders delivered by BayanGo.

**Break-even:** about 15,000 merchants on the base case at year-3 costs, or about 6,000 with the BayanGo margin. The November deck claimed break-even in year 3 at the old ₱499 / ₱999 prices; at the new prices that claim no longer holds.

## The raise (deck only, never on the public site)

- ₱5M pre-seed on a SAFE.
- ₱45M post-money valuation cap, about 11.1% at conversion.
- 20% discount to the seed round's price.
- ₱250K minimum ticket.
- Converts at the seed round, planned for months 12 to 15.

## Use of funds

| Category | Share | Amount |
| --- | ---: | ---: |
| Product and engineering | 45% | ₱2.25M |
| Merchant acquisition and community | 25% | ₱1.25M |
| Infrastructure and AI | 12% | ₱0.60M |
| Compliance and legal | 8% | ₱0.40M |
| Reserve | 10% | ₱0.50M |

## Team

- Sam G. Gumata, Founder and CEO.
- First hires: a senior engineer and a growth lead.
- Advisors: none named yet.

## Still inconsistent: decide before sending

- **Legal entity:** guma.one names SGG IT Services (DTI sole proprietorship). Other materials say Guma One Inc. and SGG Ventures LLC. A SAFE needs a company that can issue shares.
- **Investor contact:** guma.one uses ceo@sggwebs.com; the deck uses samgumata@guma.one.
- **Amount on the homepage:** the homepage investor band shows ₱5M. /investors deliberately publishes no amount.
- **Older drafts:** `investor-brief.md`, `one-page-teaser.md` and `investor-deck-outline.md` in this folder still tell the eight-product story.
