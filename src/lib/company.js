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
  live: { label: "Live · payments pending", tone: "bg-leaf-soft text-leaf", note: "Publicly usable today. Payments through a licensed gateway and business registration are being completed, so it is not yet earning revenue." },
  mvp: { label: "MVP stage", tone: "bg-[#E1ECFB] text-night", note: "A working first version is built and being tested before public launch." },
  pilot: { label: "In pilot", tone: "bg-leaf-soft text-leaf", note: "Running with a limited, named pilot group." },
  development: { label: "In development", tone: "bg-tone-2 text-night", note: "Being built. Not yet generally usable." },
  planned: { label: "Planned", tone: "bg-white text-slate2 ring-1 ring-tone-3", note: "Designed, not yet built." },
};

/*
  The eight core products of GUMA OS. `preview` = a public site that loads today
  (checked 9 Dec 2026). A public preview alone does not make a product "In market".
*/
export const PRODUCTS = [
  {
    key: "gumaweb",
    name: "GumaWeb",
    icon: "/logos/icon-gumaweb.png",
    function: "Get found",
    purpose: "Digital business presence and customer acquisition.",
    customer: "Offline and under-digitised businesses with no website.",
    problem: "Many small businesses cannot be found or trusted online, and building a site costs time and money they do not have.",
    osRole: "The acquisition wedge: a free business website that brings the owner into GUMA OS.",
    stage: "mvp",
    preview: null,
  },
  {
    key: "gumakart",
    name: "Guma Kart",
    icon: "/logos/icon-gumakart.png",
    function: "Sell",
    purpose: "Social commerce and digital storefronts.",
    customer: "Social sellers and small merchants who take orders in Messenger, Viber and Facebook.",
    problem: "Orders arrive as chat messages and are tracked by hand, so sellers lose orders and cannot see repeat customers.",
    osRole: "The selling front door: turns conversations into orders, payment requests and delivery requests.",
    stage: "live",
    preview: "https://kart.guma.one",
  },
  {
    key: "gumapay",
    name: "GumaPay",
    icon: "/logos/icon-gumapay.svg",
    function: "Get paid",
    purpose: "Payments, verification and payouts.",
    customer: "Merchants paid by GCash, Maya, QR Ph, bank transfer and cash on delivery.",
    problem: "Payments are checked screenshot by screenshot, down payments are tracked by hand and cash on delivery is hard to reconcile.",
    osRole: "The money record of the ecosystem: every payment in one place. Money moves only through licensed payment partners; GUMA does not hold customer funds.",
    stage: "mvp",
    preview: null,
  },
  {
    key: "printair",
    name: "PrintAir",
    icon: "/logos/icon-printair.png",
    function: "Produce",
    purpose: "On-demand printing commerce.",
    customer: "Businesses and organisations that need printing, and the print suppliers who serve them.",
    problem: "Buying print means calling shops, comparing quotes by hand and chasing production status.",
    osRole: "Production on demand: packaging, labels and marketing materials for merchants in the ecosystem.",
    stage: "live",
    preview: "https://printair.guma.one",
  },
  {
    key: "bayango",
    name: "BayanGo",
    icon: "/logos/icon-bayango.png",
    function: "Deliver",
    purpose: "Fulfillment and delivery coordination.",
    customer: "Merchants, riders and buyers outside the big-city delivery networks.",
    problem: "Provincial deliveries are arranged by text with no tracking, quote or proof of delivery.",
    osRole: "Fulfillment: takes an order from any GUMA app to the buyer's door.",
    stage: "live",
    preview: "https://bayango.vercel.app",
  },
  {
    key: "kuyaeddie",
    name: "Kuya Eddie",
    icon: "/logos/icon-kuyaeddie.png",
    function: "Bring in demand",
    purpose: "Pasuyo and Pabili: errands and purchases done for households.",
    customer: "Households who need errands, purchases and local services handled.",
    problem: "Finding someone reliable for an errand or a purchase is informal and hard to track.",
    osRole: "The demand engine: a household's Pabili or Pasuyo request becomes a sale for a local GUMA merchant and a job for a BayanGo rider. Kuya Eddie is where the household asks; BayanGo is how the order gets there.",
    stage: "live",
    preview: "https://kuyaeddie.guma.one",
  },
  {
    key: "aistudio",
    name: "GumaAds",
    icon: "/logos/icon-gumaads.svg",
    function: "Market with AI",
    purpose: "AI video ads and posts, made from one prompt.",
    customer: "Owners who need ads and posts every week but cannot hire a marketer or a videographer.",
    problem: "One video ad means paying a videographer and an editor, so most small businesses post a few photos when they have time, or nothing.",
    osRole: "The marketing engine of GUMA OS: it builds ads from the products, prices and photos already in Guma Kart and GumaWeb, and it is the shared AI the other apps are designed to call on.",
    stage: "live",
    preview: null,
  },
  {
    key: "gumapulse",
    name: "GumaPulse",
    icon: "/logos/icon-gumapulse.svg",
    function: "Read the business",
    purpose: "Business insights across every GUMA app.",
    customer: "Owners who want to know how the business is doing today without opening five apps.",
    problem: "Each tool keeps its own numbers, so the owner rarely sees the whole picture until it is too late.",
    osRole: "The owner's view of GUMA OS: reads sales, stock, payments and customers and flags what needs attention.",
    stage: "mvp",
    preview: null,
  },
];

export const productByKey = Object.fromEntries(PRODUCTS.map((p) => [p.key, p]));

/* What exists today versus what the seed round is for. Used on /investors and the homepage. */
export const STATUS_TODAY = {
  built: [
    "Guma Kart, PrintAir, Kuya Eddie, BayanGo and GumaAds are live and publicly usable. Payments through a licensed gateway and business registration are being completed.",
    "GumaWeb, GumaPay and GumaPulse are in the MVP stage: a working first version, being tested before public launch.",
    "A founder team with twelve years of print and online-selling operations in Pampanga.",
  ],
  notYet: [
    "One shared GUMA account across the apps.",
    "A shared wallet or payment system. Any payment or remittance feature will run through licensed partners.",
    "Public launch of the three products in the MVP stage.",
    "Verified revenue, merchant counts or pilot results to publish.",
  ],
};

/* Public MSME counts. Definitions and years differ by country. */
export const DTI_URL = "https://dti.gov.ph/resources/msme-statistics";
