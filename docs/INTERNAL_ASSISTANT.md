# Internal assistant

Route: `/internal/assistant`

This is a staff-only messaging assistant for home-based support. It has two modes:

- **Ask the assistant** — answers internal questions from the current product, pricing, policy and FAQ knowledge base.
- **Draft a reply** — turns a customer message and channel into a draft for staff review. Nothing is sent automatically.

## Grounding

`src/lib/faqs.js` is the canonical public FAQ source. `src/lib/knowledgeBase.js` combines those FAQs with the product catalogue, live/MVP statuses, pricing rules, company/support facts and founder credentials.

The assistant uses keyword retrieval to select the most relevant entries, then sends only those source excerpts to the model. It is instructed to:

- answer only from the excerpts
- say when it does not know
- never invent prices, launch dates, customer counts or partnerships
- cite sources
- draft messages for human approval only

This is retrieval-grounded content, not model fine-tuning.

## Access

Production requires both:

1. A Base44-authenticated staff user.
2. The user's email in `VITE_INTERNAL_AGENT_EMAILS` (comma-separated).

If `VITE_INTERNAL_AGENT_EMAILS` is not configured in production, the page denies access. In local development, a preview is allowed so the UI can be reviewed.

## AI

The assistant calls `base44.integrations.Core.InvokeLLM` with `gpt_5_mini` when the app identity is configured. If Base44 AI is unavailable, the page falls back visibly to **Local grounded mode** and shows source notes instead of pretending an answer was generated.

No customer message is sent automatically.

## Deploy checklist

- Add `VITE_INTERNAL_AGENT_EMAILS` to the production environment.
- Confirm Base44 auth is configured for staff accounts.
- Confirm Base44 `InvokeLLM` is enabled for the app.
- Do not link the route publicly; it is intentionally absent from the navbar and footer.
