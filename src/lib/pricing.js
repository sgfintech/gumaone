export const PRICING_TIERS = [
  {
    name: "Starter",
    tagline: "For solo sellers launching their first social storefront.",
    monthlyPrice: 0,
    annualPrice: 0,
    cta: "Start Free",
    href: "https://kart.guma.one",
    features: [
      "GumaKart mobile storefront link",
      "Up to 50 orders per month",
      "Manual GCash & Maya payment logging",
      "Basic BayanGo waybill generator",
    ],
  },
  {
    name: "Growth",
    tagline: "For daily Messenger, IG & TikTok sellers scaling fast.",
    monthlyPrice: 899,
    annualPrice: 719,
    featured: true,
    cta: "Ask about Growth",
    href: "mailto:info@sggwebs.com?subject=Growth%20plan",
    features: [
      "Unlimited orders & product variants",
      "GumaChat unified Messenger & IG inbox",
      "GumaPay GCash/Maya matching (MVP)",
      "Taglish AI reply & cart suggestions",
      "Automated BayanGo rider dispatch",
    ],
  },
  {
    name: "Pro + Live Studio",
    tagline: "For live sellers, high-volume brands & multi-staff teams.",
    monthlyPrice: 2499,
    annualPrice: 1999,
    cta: "Book Pro Demo",
    href: "mailto:info@sggwebs.com?subject=Pro%20%2B%20Live%20Studio%20demo",
    features: [
      "Everything in Growth",
      "Early access: HD Live Selling stream overlay + 'Mine' auto-cart",
      "24/7 Taglish AI sales assistant with owner controls",
      "Up to 5 staff accounts with role permissions",
      "GumaPrint custom packaging auto-reorders",
    ],
  },
];

export const PRICING_FAQS = [
  {
    question: "Do I need a DTI permit or business bank account to start?",
    answer:
      "No. You can launch your GumaKart store and start tracking GCash or Maya payments using your existing wallet. Formal business details can follow when you are ready for a paid plan.",
  },
  {
    question: "How does GumaPay stop fake GCash screenshots?",
    answer:
      "GumaPay is being built to verify incoming payment reference numbers and checkout links before flipping an order to PAID, so a staff member does not have to match cropped screenshots by hand. It is currently in the MVP stage.",
  },
  {
    question: "Does the AI understand Taglish and 'Mine' comments?",
    answer:
      "GumaChat is designed for Philippine social-commerce language such as “mine,” “pa-lock,” “HM sis” and “COD.” It drafts replies and cart suggestions from your catalogue and customer context; you approve before anything is sent.",
  },
  {
    question: "What is included in Pro + Live Studio?",
    answer:
      "Pro adds early access to the HD Live Selling stream overlay and “Mine” auto-cart, a Taglish AI sales assistant with owner controls, up to five staff accounts with roles, and GumaPrint packaging auto-reorders. Everything in Growth is included.",
  },
];

export function annualSaving(tier) {
  if (!tier.monthlyPrice) return 0;
  return Math.round((1 - tier.annualPrice / tier.monthlyPrice) * 100);
}
