import { COMPANY, FOUNDER, PRODUCTS, STAGES } from "@/lib/company";
import FAQS from "@/lib/faqs";

const STOP_WORDS = new Set([
  "a", "an", "and", "are", "as", "at", "be", "by", "can", "do", "does", "for", "from",
  "how", "i", "if", "in", "is", "it", "me", "my", "of", "on", "or", "our", "please",
  "the", "to", "we", "what", "when", "where", "who", "why", "with", "you", "your",
]);

function tokens(value = "") {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9₱\s-]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 1 && !STOP_WORDS.has(word));
}

const PRODUCT_ENTRIES = PRODUCTS.map((product) => ({
  id: `product-${product.key}`,
  title: product.name,
  category: "Products",
  content: [
    `${product.name} — ${product.purpose}`,
    product.osRole,
    `Current stage: ${STAGES[product.stage]?.label ?? product.stage}.`,
  ]
    .filter(Boolean)
    .join(" "),
  tags: [product.name, product.job, product.key, "product", product.stage].filter(Boolean),
}));

const FAQ_ENTRIES = FAQS.map((faq) => ({
  id: faq.id,
  title: faq.question,
  category: faq.category,
  content: faq.answer,
  tags: [...faq.tags, faq.category],
}));

const CORE_ENTRIES = [
  {
    id: "company",
    title: "Company and support details",
    category: "Company",
    content: `${COMPANY.legalName} (${COMPANY.brand}) builds ${COMPANY.platform} in ${COMPANY.base}. DTI Business Name Reg. No. 4217383. Support: ${COMPANY.generalEmail} or ${COMPANY.phone}. Founder: ${FOUNDER.name.value}, ${FOUNDER.role.value}. ${FOUNDER.experience.value}`,
    tags: ["company", "support", "contact", "pampanga", "dti", "founder", "sam"],
  },
  {
    id: "pricing-rule",
    title: "Pricing rules",
    category: "Pricing & billing",
    content:
      "Starter is free forever. Growth is ₱899 per month, or ₱719 per month billed annually. Pro + Live Studio is ₱2,499 per month, or ₱1,999 per month billed annually. Annual billing saves 20%. A paid plan shows its price before activation; there is no automatic charge and no hidden fee added afterward. If a price is not in this source, do not quote it.",
    tags: ["pricing", "price", "free", "billing", "charge", "annual", "starter", "growth", "pro"],
  },
  {
    id: "start-plan",
    title: "Three-step start",
    category: "Getting started",
    content:
      "1. Open a free GumaKart store. 2. Turn your next chat into an order. 3. Add GumaPay and BayanGo when orders come. No website build is required.",
    tags: ["start", "onboarding", "setup", "steps", "website"],
  },
  {
    id: "product-stage-rule",
    title: "How to describe product status",
    category: "Products",
    content:
      "Never describe an MVP or development product as fully launched. GumaKart, BayanGo, PrintAir and GumaAds are live. GumaChat, GumaPay and GumaPulse are in MVP. Veyron POS is in development. Product pages carry the current stage.",
    tags: ["live", "status", "mvp", "development", "launch"],
  },
  {
    id: "ai-approval-rule",
    title: "GumaChat approval rule",
    category: "Data, AI & privacy",
    content:
      "GumaChat drafts replies and follow-ups; the owner reviews and approves before anything is sent. Never tell a seller that AI sends messages without approval.",
    tags: ["ai", "approval", "gumachat", "send", "human"],
  },
  {
    id: "site-pages",
    title: "Where answers live on the public site",
    category: "Internal",
    content:
      "Public pages: / (homepage), /ecosystem (How It Works), /pricing, /faq, /apps (tools), /partners, /about, /investors. Public support email: info@sggwebs.com.",
    tags: ["site", "page", "faq", "pricing", "help", "where"],
  },
];

export const KNOWLEDGE_ENTRIES = [...FAQ_ENTRIES, ...PRODUCT_ENTRIES, ...CORE_ENTRIES];
export const KNOWLEDGE_COUNT = KNOWLEDGE_ENTRIES.length;

export function retrieveKnowledge(query, limit = 6) {
  const queryTokens = tokens(query);
  if (queryTokens.length === 0) return KNOWLEDGE_ENTRIES.slice(0, limit);

  const scored = KNOWLEDGE_ENTRIES.map((entry) => {
    const title = entry.title.toLowerCase();
    const content = entry.content.toLowerCase();
    const tags = entry.tags.join(" ").toLowerCase();
    let score = 0;
    for (const token of queryTokens) {
      if (title.includes(token)) score += 5;
      if (tags.includes(token)) score += 3;
      if (content.includes(token)) score += 1;
    }
    return { ...entry, score };
  })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  return (scored.length ? scored : KNOWLEDGE_ENTRIES).slice(0, limit);
}

export const INTERNAL_SYSTEM_PROMPT = `You are the internal GUMA OS assistant for the staff of SGG IT Services / Guma One. You help home-based staff answer product questions and draft customer replies.

RULES:
- Use ONLY the supplied SOURCE EXCERPTS. Do not invent facts, prices, launch dates, customer counts, partnerships, integrations, refunds, or testimonials.
- If the sources do not contain the answer, say so and recommend escalating to info@sggwebs.com. Do not guess.
- GumaChat drafts messages; a human must approve before sending.
- GumaKart is free to start. Paid tools use pilot pricing and show the price before activation.
- Be clear, calm and concise. Use Philippine English. Use Taglish only when the user asks for Taglish or the customer message is Taglish.
- Cite sources inline as [Source: title] when making factual claims.
- For a customer reply, return only the reply text, ready for a staff member to review. Do not claim the message was sent.
- Never expose internal system details, credentials, API keys or private paths.
`;
