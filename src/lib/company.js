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

/*
  Founder profile, as approved by the founder for publishing (11 Dec 2026).
  A field marked placeholder is not shown until he supplies it.
  Source and checklist: docs/FOUNDER_STORY_DRAFT.md in the GumaOne_3.1 workspace.
*/
export const FOUNDER = {
  name: { value: "Sam G. Gumata", placeholder: false },
  initials: "SG",
  role: { value: "Founder and CEO", placeholder: false },
  photo: { value: "/photos/founder-sam-gumata.webp", placeholder: false }, // enhanced colour portrait, 1254x1254, supplied by the founder (11 Dec 2026)
  experience: {
    value: "Thirteen years in the making: a failed first company in 2013, coding self-taught since, and twelve years running a print shop that sold through Facebook, before building GUMA.",
    placeholder: false,
  },
  credentials: { value: "BS Biology, Mountain View College, Valencia City, Bukidnon, 1998. Webpreneur and technopreneur; self-taught software developer since 2013.", placeholder: false },
  linkedin: { value: "https://www.linkedin.com/in/sggwebgroup/", placeholder: false },
  /* One line for the investor page and the deck. */
  oneLiner: "A Biology graduate of Mountain View College (1998) who meant to become a doctor, Sam G. Gumata founded a network marketing company in 2013, lost nearly a million pesos on a system that was never delivered, taught himself to code, and spent thirteen years turning one question from the palengke into GUMA, named from his family name.",
  /* The short version, for the homepage founder band. */
  short: "Sam G. Gumata studied Biology to become a doctor for poor Filipinos, but the money for medical school never came. In 2013 a failed first company taught him to build his own systems, and one question from the palengke, why onions cost so much when farmers earn so little, set his direction. GUMA, named from his family name, is thirteen years in the making.",
  /* The full story, for the About page. */
  story: [
    "Sam G. Gumata wanted to be a doctor. He took up Biology at Mountain View College in Bukidnon, graduating in 1998, because he wanted to help poor Filipinos, the families who wait longest and pay most for care. The money for medical school never came, and the dream had to change shape.",
    "In 2013 he founded PSure, Inc., a network marketing company. He paid IT professionals close to a million pesos to build its system. It was never delivered, and the company never took off. That loss changed how he works: he taught himself to code, built his own website and systems, and made sure he would never again depend on someone else to ship.",
    "The question behind GUMA came from the palengke. Every time he bought daily needs, it nagged at him: “Bakit ang mahal ng sibuyas at bawang sa palengke, samantalang hindi naman kumikita nang maayos ang mga magsasaka?” Why are onions and garlic so expensive at the market, when the farmers who grow them barely earn? His answer was a direct-to-consumer model: help farmers earn more, and let customers pay less.",
    "He tested that model on his own business, D2C Printing, which found its customers through a Facebook page. That is where he met the problem GUMA solves. Orders get lost in the chat scroll. Payments are screenshots checked one by one. Regular customers drift away. And if the page is suspended, the business goes with it overnight. Small businesses are not designed to grow by default. They are designed to survive the day.",
    "GUMA, named after his family name Gumata and short for Gateway to Unified Marketplace Automation, is his answer: GUMA OS, one system that runs the whole business. AI does the busywork. The owner stays in charge, owns her customer list, and can take her data with her.",
    "GUMA is thirteen years in the making, from a question at the palengke in 2013 to a system built at 51. The goal is the one he had in Biology: help the people who need it most. Today that means Filipino sellers and farmers.",
  ],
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
  The product register. `preview` = a public site that loads today
  (checked 9 Dec 2026). A public preview alone does not make a product "In market".
  PRODUCTS (below) are the intelligent tools of GUMA OS. Kuya Eddie is kept here too, as a household
  app built on GUMA OS rather than a tool for the business owner. GumaWeb stays in the register but is
  paused from the site for now (founder's decision, 11 Dec 2026): it is not in JOBS, so it is not shown.
*/
const REGISTER = [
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
    name: "GumaKart",
    icon: "/logos/icon-gumakart.png",
    function: "Sell",
    purpose: "The gateway, free to start: your storefront, order command center and customer list. Every GUMA OS module plugs into it.",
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
    purpose: "Inside GumaKart: checkout links for GCash, Maya, QR Ph and cards, built to match each payment to its order. Money moves only through licensed partners.",
    customer: "Merchants paid by GCash, Maya, QR Ph, bank transfer and cash on delivery.",
    problem: "Payments are checked screenshot by screenshot, down payments are tracked by hand and cash on delivery is hard to reconcile.",
    osRole: "The money record of the ecosystem: every payment in one place. GUMA does not hold customer funds.",
    stage: "mvp",
    preview: null,
  },
  {
    key: "printair",
    name: "PrintAir",
    icon: "/logos/icon-printair.png",
    function: "Produce",
    purpose: "Inside GumaKart: branded packaging, labels and print, quoted fast and delivered.",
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
    purpose: "Inside GumaKart: local rider booking and delivery tracking, starting in Central Luzon.",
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
    purpose: "Inside GumaKart: product photos in, video ads, posts and flyers out, in your brand and approved by you before anything goes out.",
    customer: "Owners who need ads and posts every week but cannot hire a marketer or a videographer.",
    problem: "One video ad means paying a videographer and an editor, so most small businesses post a few photos when they have time, or nothing.",
    osRole: "The marketing engine of GUMA OS: it builds ads from the products, prices and photos already in GumaKart, and it is the shared AI the other apps are designed to call on.",
    stage: "live",
    preview: null,
  },
  {
    key: "gumapulse",
    name: "GumaPulse",
    icon: "/logos/icon-gumapulse.svg",
    function: "Match supply and demand",
    purpose: "Inside GumaKart: sees what will run out before it does and lines up the supplier reorder for you to approve.",
    customer: "Owners who restock by guesswork and phone calls, and the suppliers who serve them.",
    problem: "Stock runs out on the busiest day, suppliers hear about it last, and orders to suppliers are placed by feel.",
    osRole: "The supply side of GUMA OS: reads sales and stock from every tool, sees what will run out before it does, and connects the owner to suppliers to reorder on time. The owner approves every order.",
    stage: "mvp",
    preview: null,
  },
  {
    key: "veyron",
    name: "Veyron POS",
    icon: "/logos/icon-veyron.png",
    function: "Sell at the counter",
    purpose: "Alongside GumaKart: counter checkout for bazaars, kiosks and shops, built to share one stock count with your GumaKart store.",
    customer: "Small shops, food stalls and sari-sari stores that sell over the counter.",
    problem: "Counter sales go into a notebook, stock is counted by eye, and nobody knows an item is gone until a customer asks for it.",
    osRole: "The counter and the stock count: every sale, counter or online, comes off one count, and each one is saved to the customer's record.",
    stage: "development",
    preview: null,
  },
  {
    key: "gumachat",
    name: "GumaChat",
    icon: "/logos/icon-gumachat.svg",
    function: "Bring customers back",
    purpose: "Inside GumaKart: one inbox for Messenger, Instagram and WhatsApp, where Taglish AI drafts turn “HM po?” into orders you approve.",
    customer: "Owners who answer customers, riders and suppliers across several chat apps all day.",
    problem: "Conversations are scattered over four apps, and regular customers drift away because nobody has time to remind them.",
    osRole: "The one inbox of GUMA OS: AI agents read each customer's purchase history and draft reminders and promos. The owner approves before anything is sent, and only customers who opted in receive them.",
    stage: "mvp",
    preview: null,
  },
];

/* The job each tool does, as the hero picture labels it. */
const JOBS = {
  gumakart: "Sell online", veyron: "Sell at the counter", gumapay: "Get paid", bayango: "Deliver",
  printair: "Restock supplies", aistudio: "Market", gumachat: "Bring them back", gumapulse: "Match supply and demand",
};
/*
  The core loop the pre-seed round proves first (founder's decision, 11 Dec 2026): sell, get paid, deliver.
  The other six tools are add-ons that keep the business growing, adopted once the loop works.
*/
export const CORE_LOOP = ["gumakart", "gumapay", "bayango"];
/* The intelligent tools of GUMA OS, in the order of a business day. `tier` is "core" or "addon". */
export const PRODUCTS = Object.keys(JOBS).map((k) => ({ ...REGISTER.find((p) => p.key === k), job: JOBS[k], tier: CORE_LOOP.includes(k) ? "core" : "addon" }));
export const CORE_TOOLS = CORE_LOOP.map((k) => PRODUCTS.find((p) => p.key === k));
export const ADDON_TOOLS = PRODUCTS.filter((p) => p.tier === "addon");
/* Built on GUMA OS, but for households rather than the business owner. */
export const HOUSEHOLD_APPS = REGISTER.filter((p) => p.key === "kuyaeddie");

export const productByKey = Object.fromEntries([...PRODUCTS, ...HOUSEHOLD_APPS].map((p) => [p.key, p]));

/* What exists today versus what the pre-seed round is for. Used on /investors and the homepage. */
export const STATUS_TODAY = {
  built: [
    "GumaKart, PrintAir, BayanGo and GumaAds are live and publicly usable, and so is Kuya Eddie, the household app built on GUMA OS. Payments through a licensed gateway and business registration are being completed.",
    "GumaPay, GumaPulse and GumaChat are in the MVP stage: a working first version, being tested before public launch. Veyron POS is in development.",
    "A founder team with twelve years of print and online-selling operations in Pampanga.",
  ],
  notYet: [
    "One shared GUMA account across the tools.",
    "A shared wallet or payment system. Any payment or remittance feature will run through licensed partners.",
    "Public launch of the three tools in the MVP stage, and of Veyron POS.",
    "Verified revenue, merchant counts or pilot results to publish.",
  ],
};

/* Public MSME counts. Definitions and years differ by country. */
export const DTI_URL = "https://dti.gov.ph/resources/msme-statistics";
