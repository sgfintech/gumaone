/*
  Company facts for the investor-facing pages. One source of truth.

  Rules:
  - Only facts already published on guma.one or confirmed by the founders go here.
  - Anything not yet confirmed is a PLACEHOLDER and renders as a visible
    "To be confirmed" chip, never as a fact. Search for `placeholder: true`.
  - Product maturity uses four stages only: In market, In pilot, In development, Planned.
    No product is marked In market or In pilot until the founders confirm non-founder use.
*/

export const COMPANY = {
  brand: "Guma One",
  platform: "GUMA OS",
  category: "SMB Digital Operating Ecosystem",
  promise: "One connected ecosystem. Every business operation working together.",
  legalName: "SGG IT Services",
  registration: "DTI Business Name Reg. No. 4217383",
  base: "Porac, Pampanga, Philippines",
  address: "B1 L2 Phase 3 Fiesta Communities 2, Manibaug Paralaya, Porac 2008, Pampanga",
  phone: "+63 976 659 4357",
  phoneHref: "tel:+639766594357",
  generalEmail: "info@sggwebs.com",
  investorEmail: "ceo@sggwebs.com",
  beachhead: "Central Luzon",
};

/* Founder profile. Every field marked placeholder must be supplied by the founders. */
export const FOUNDER = {
  name: { value: "Founder name", placeholder: true },
  role: { value: "Founder and CEO", placeholder: true },
  photo: { value: null, placeholder: true },
  experience: {
    value: "Twelve years running a print shop and selling on Facebook before building the GUMA apps.",
    placeholder: false,
  },
  credentials: { value: "Education, prior roles and notable achievements", placeholder: true },
  linkedin: { value: null, placeholder: true },
};

export const STAGES = {
  market: { label: "In market", tone: "bg-leaf-soft text-leaf", note: "Publicly available and used by people outside the team." },
  pilot: { label: "In pilot", tone: "bg-leaf-soft text-leaf", note: "Running with a limited, named pilot group." },
  development: { label: "In development", tone: "bg-tone-2 text-night", note: "Being built. Not yet generally usable." },
  planned: { label: "Planned", tone: "bg-white text-slate2 ring-1 ring-tone-3", note: "Designed, not yet built." },
};

/*
  The seven core products of GUMA OS. `preview` = a public site that loads today
  (checked 9 Dec 2026). A public preview alone does not make a product "In market".
*/
export const PRODUCTS = [
  {
    key: "gumakart",
    name: "Guma Kart",
    icon: "/logos/icon-gumakart.webp",
    function: "Sell",
    purpose: "Social commerce and digital storefronts.",
    customer: "Social sellers and small merchants who take orders in Messenger, Viber and Facebook.",
    problem: "Orders arrive as chat messages and are tracked by hand, so sellers lose orders and cannot see repeat customers.",
    osRole: "The selling front door: turns conversations into orders, payment requests and delivery requests.",
    stage: "development",
    preview: "https://kart.guma.one",
  },
  {
    key: "gumaweb",
    name: "GumaWeb",
    icon: "/logos/icon-gumaweb.webp",
    function: "Get found",
    purpose: "Digital business presence and customer acquisition.",
    customer: "Offline and under-digitised businesses with no website.",
    problem: "Many small businesses cannot be found or trusted online, and building a site costs time and money they do not have.",
    osRole: "The acquisition wedge: a free business website that brings the owner into GUMA OS.",
    stage: "planned",
    preview: null,
  },
  {
    key: "aistudio",
    name: "Guma AI Studio",
    icon: "/logos/icon-aistudio.webp",
    function: "Work smarter",
    purpose: "AI-assisted content, customer replies, insight and automation.",
    customer: "Owners who need marketing and follow-up done but cannot hire for it.",
    problem: "Posting, replying and following up take hours an owner does not have.",
    osRole: "Both a product owners use and the shared intelligence the other apps are designed to call on.",
    stage: "planned",
    preview: null,
  },
  {
    key: "kuyaeddie",
    name: "Kuya Eddie",
    icon: "/logos/icon-kuyaeddie.webp",
    function: "Serve households",
    purpose: "Pasuyo and Pabili: errands and purchases done for households.",
    customer: "Households who need errands, purchases and local services handled.",
    problem: "Finding someone reliable for an errand or a purchase is informal and hard to track.",
    osRole: "The consumer side: brings household demand to local merchants and service providers.",
    stage: "development",
    preview: "https://kuyaeddie.guma.one",
  },
  {
    key: "printair",
    name: "PrintAir",
    icon: "/logos/icon-printair.webp",
    function: "Produce",
    purpose: "On-demand printing commerce.",
    customer: "Businesses and organisations that need printing, and the print suppliers who serve them.",
    problem: "Buying print means calling shops, comparing quotes by hand and chasing production status.",
    osRole: "Production on demand: packaging, labels and marketing materials for merchants in the ecosystem.",
    stage: "development",
    preview: "https://printair.guma.one",
  },
  {
    key: "veyron",
    name: "Veyron POS",
    icon: "/logos/icon-veyron.webp",
    function: "Run the counter",
    purpose: "Point of sale, sales and inventory.",
    customer: "Physical shops, food stalls and market vendors.",
    problem: "Sales and stock are kept in notebooks, so owners cannot see margins or reorder on time.",
    osRole: "In-store operations: sales and stock that can share one catalogue with online selling.",
    stage: "development",
    preview: null,
  },
  {
    key: "bayango",
    name: "BayanGo",
    icon: "/logos/icon-bayango.webp",
    function: "Deliver",
    purpose: "Fulfillment and delivery coordination.",
    customer: "Merchants, riders and buyers outside the big-city delivery networks.",
    problem: "Provincial deliveries are arranged by text with no tracking, quote or proof of delivery.",
    osRole: "Fulfillment: takes an order from any GUMA app to the buyer's door.",
    stage: "development",
    preview: null,
  },
];

export const productByKey = Object.fromEntries(PRODUCTS.map((p) => [p.key, p]));

/* What exists today versus what the seed round is for. Used on /investors and the homepage. */
export const STATUS_TODAY = {
  built: [
    "Public preview sites for Guma Kart, PrintAir and Kuya Eddie.",
    "Working product code for Veyron POS and BayanGo, not yet publicly available.",
    "A founder team with twelve years of print and online-selling operations in Pampanga.",
  ],
  notYet: [
    "One shared GUMA account across the apps.",
    "A shared wallet or payment system. Any payment or remittance feature will run through licensed partners.",
    "The GumaWeb free-website programme and Guma AI Studio as a product.",
    "Verified revenue, merchant counts or pilot results to publish.",
  ],
};

/* Public MSME counts. Definitions and years differ by country. */
export const DTI_URL = "https://dti.gov.ph/resources/msme-statistics";
