/*
  Waitlist pages for the core products that have no live link yet.
  Copy rules: every promise is phrased as what the product is built to do; no launch
  dates, no sign-up counts, no countdowns, no invented perks or prices. The urgency is
  real and stated plainly: invitations go out in waitlist order, Central Luzon first,
  and the seed round that builds these products is being prepared now.
*/

export const WAITLIST = {
  gumaweb: {
    key: "gumaweb",
    title: "Your business, found online.",
    sub: "GumaWeb makes a website for your business before you ask, and you claim it free. Join the waitlist to get yours in the first wave.",
    before: [
      "Customers search, find nothing and buy from the shop next door.",
      "A Facebook page is the only address the business has.",
      "A web designer costs more than a good month's profit.",
    ],
    after: [
      "A site made for you, with your hours, map, photos and products.",
      "Claimed and published from your phone in a few minutes.",
      "Upgrades only when you want them: your own domain, bookings, a store.",
    ],
    features: [
      ["Made before you ask", "GumaWeb prepares a first draft from your public business details, so the hard part is already done when you arrive."],
      ["Yours to claim, free", "Check it, fix what is wrong and publish. Claiming costs nothing."],
      ["Ready to sell when you are", "The same site opens a Guma Kart store, so the people who find you can order from you."],
    ],
    connects: ["gumakart", "aistudio", "gumapulse"],
    cost: "Claiming and publishing your GumaWeb site is free. Paid plans add things like your own domain and bookings; their prices will be published before anyone is asked to pay.",
    investor: "GumaWeb is how GUMA OS brings merchants in at no cost. Every claimed site is a business that can add Guma Kart, GumaPay and the rest without being found and sold to a second time.",
  },
  gumapay: {
    key: "gumapay",
    title: "Stop checking screenshots.",
    sub: "GumaPay matches every payment to its order, through licensed payment partners, so you know who has paid without scrolling back through chats.",
    before: [
      "GCash screenshots checked one by one, sometimes twice.",
      "Bank transfers matched to orders by hand, late at night.",
      "Cash on delivery tracked in a notebook that never quite adds up.",
    ],
    after: [
      "Each payment linked to the order it pays for.",
      "GCash, Maya, QR Ph, bank transfer and cash on delivery in one record.",
      "Money moving only through licensed partners. GUMA never holds your funds.",
    ],
    features: [
      ["One payment record", "Every way your customers pay ends up in the same list, matched to the order it belongs to."],
      ["Orders that mark themselves paid", "When a payment is confirmed, the Guma Kart order moves on to packing and delivery."],
      ["Licensed partners only", "Payments and payouts run through licensed payment providers. GUMA does not hold customer money."],
    ],
    connects: ["gumakart", "printair", "gumapulse"],
    cost: "Pricing will follow the payment partners' own fees and will be published before launch. Nobody is charged for joining the waitlist.",
    investor: "Payments are where a small business's day is won or lost. GumaPay turns every Guma Kart and PrintAir order into a matched payment record, the data the rest of GUMA OS runs on.",
  },
  aistudio: {
    key: "aistudio",
    title: "Your posts and replies, drafted.",
    sub: "Guma AI Studio writes your posts, answers the questions customers always ask and drafts reorders. You approve before anything goes out.",
    before: [
      "Captions written at midnight, after the shop closes.",
      "The same five questions answered fifty times a week.",
      "Promos planned for payday, then forgotten.",
    ],
    after: [
      "A week of posts drafted from your own products and prices.",
      "Answers to common questions ready to send in one tap.",
      "Nothing published or sent without your OK.",
    ],
    features: [
      ["Drafts in your language", "English, Filipino or Taglish, in a voice that sounds like your shop, not a brochure."],
      ["You stay in charge", "Every draft waits for your approval. A person decides; the AI does the typing."],
      ["Works across GUMA", "The same assistant drafts store listings in Guma Kart, print briefs for PrintAir and replies to customers."],
    ],
    connects: ["gumakart", "gumaweb", "printair"],
    cost: "Guma AI Studio will be priced by use, so a small shop pays for a small amount. Prices will be published before launch.",
    investor: "AI makes it possible to sell a micro business the help it could never hire. Guma AI Studio is the shared intelligence every GUMA app is designed to call on.",
  },
  gumapulse: {
    key: "gumapulse",
    title: "See your business in one screen.",
    sub: "GumaPulse brings sales, stock, payments and customers from every GUMA app into one view, and tells you each morning what needs attention.",
    before: [
      "Sales added up at the end of the month, if at all.",
      "Stock runs out before anyone notices.",
      "No idea which customers keep coming back.",
    ],
    after: [
      "Today's sales and payments at a glance.",
      "A warning before your best seller runs out.",
      "Your returning customers, by name.",
    ],
    features: [
      ["One view of everything", "Orders from Guma Kart, jobs from PrintAir and household orders from Kuya Eddie, read together."],
      ["A short list each morning", "Low stock, unpaid orders and customers who have gone quiet, in plain words."],
      ["Better with every app", "Each GUMA app you add gives GumaPulse more to read, so the picture gets sharper as you grow."],
    ],
    connects: ["gumakart", "printair", "kuyaeddie"],
    cost: "GumaPulse is planned as part of the paid GUMA plans. Prices will be published before launch.",
    investor: "GumaPulse is the reason to stay: once a business sees its whole day in one screen, every app feeding that screen becomes harder to leave.",
  },
};

export const WAITLIST_KEYS = Object.keys(WAITLIST);

export const BUSINESS_TYPES = [
  "Sari-sari or retail store",
  "Online seller",
  "Food or eatery",
  "Print or design shop",
  "Services",
  "Other",
];

export const ROLES = ["I run a business", "I want to invest", "I want to partner"];
