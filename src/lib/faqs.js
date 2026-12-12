export const FAQ_CATEGORIES = [
  "Getting started",
  "Products",
  "Pricing & billing",
  "Payments & delivery",
  "Data, AI & privacy",
  "Support",
];

const FAQS = [
  {
    id: "what-is-guma-os",
    category: "Getting started",
    question: "What is GUMA OS?",
    answer:
      "GUMA OS is one connected system for Philippine social sellers. It brings the work of selling through chat, collecting payment, booking delivery, keeping customer records, and printing under one roof. GumaKart is the free starting point; GumaChat, GumaPay, BayanGo, PrintAir, GumaAds, GumaPulse and Veyron POS are modules you can add as the shop grows.",
    tags: ["guma os", "what is", "platform", "system", "overview"],
  },
  {
    id: "who-is-it-for",
    category: "Getting started",
    question: "Who is GUMA OS for?",
    answer:
      "GUMA OS is built for Filipino social sellers and small shops that take orders through Messenger, Facebook, TikTok and similar chat apps. It is designed for phone-first, GCash-first, Taglish workflows, starting with Central Luzon.",
    tags: ["who", "social seller", "msme", "philippines", "seller"],
  },
  {
    id: "do-i-need-a-website",
    category: "Getting started",
    question: "Do I need a website to start?",
    answer:
      "No. You can start with a free GumaKart store and share its checkout link in the chat apps you already use. There is no website build required to begin.",
    tags: ["website", "store", "gumakart", "start"],
  },
  {
    id: "do-i-have-to-leave-chat-apps",
    category: "Getting started",
    question: "Do I have to stop selling on Messenger, Facebook or TikTok?",
    answer:
      "No. GUMA OS is designed to work around the conversations you already have. Keep selling where your customers are; GumaChat and GumaKart help turn those conversations into tracked orders without pulling buyers into a new marketplace.",
    tags: ["messenger", "facebook", "tiktok", "chat", "social"],
  },
  {
    id: "how-do-i-start",
    category: "Getting started",
    question: "How do I start?",
    answer:
      "Open a free GumaKart store, share the checkout link in your next conversation, and confirm the order. When the volume justifies it, add GumaPay for payment matching and BayanGo for local delivery.",
    tags: ["start", "onboarding", "steps", "setup"],
  },
  {
    id: "what-is-gumakart",
    category: "Products",
    question: "What is GumaKart?",
    answer:
      "GumaKart is the free gateway: a social storefront and order entry for chat-based selling. It turns an inquiry into an itemized order with a checkout link, instead of leaving the sale in a chat thread.",
    tags: ["gumakart", "storefront", "orders", "checkout"],
  },
  {
    id: "what-is-gumachat",
    category: "Products",
    question: "What is GumaChat?",
    answer:
      "GumaChat is the conversation-to-order module. Its AI drafts replies and follow-ups in Taglish or English from your catalogue and customer context. You review and approve before anything is sent. GumaChat is currently in the MVP stage.",
    tags: ["gumachat", "ai", "chat", "replies", "taglish"],
  },
  {
    id: "what-is-gumapay",
    category: "Products",
    question: "What is GumaPay?",
    answer:
      "GumaPay is the payment-matching module. It is designed to match GCash, Maya and QR Ph payments to the right order automatically. Payments move through licensed payment partners; GUMA does not hold customer funds. GumaPay is currently in the MVP stage.",
    tags: ["gumapay", "payments", "gcash", "maya", "qr ph"],
  },
  {
    id: "what-is-bayango",
    category: "Products",
    question: "What is BayanGo?",
    answer:
      "BayanGo coordinates local delivery. It is built to book riders, generate waybills and track a delivery from the same order record. Coverage starts in Central Luzon and depends on the local rider network.",
    tags: ["bayango", "delivery", "rider", "waybill"],
  },
  {
    id: "what-is-printair",
    category: "Products",
    question: "What is PrintAir?",
    answer:
      "PrintAir handles on-demand packaging and printing, such as branded packaging, labels and waybills. It is live today.",
    tags: ["printair", "printing", "packaging", "labels"],
  },
  {
    id: "what-is-gumaads",
    category: "Products",
    question: "What is GumaAds?",
    answer:
      "GumaAds creates video ads and social posts from a prompt, using the products, prices and photos already in your shop. You approve the output before it goes out. GumaAds is live today.",
    tags: ["gumaads", "ads", "video", "marketing", "content"],
  },
  {
    id: "what-is-gumapulse",
    category: "Products",
    question: "What is GumaPulse?",
    answer:
      "GumaPulse matches supply and demand: it watches stock, supplier availability and demand signals, then drafts a reorder for the owner to approve. It is currently in the MVP stage.",
    tags: ["gumapulse", "stock", "supply", "demand", "reorder"],
  },
  {
    id: "what-is-veyron",
    category: "Products",
    question: "What is Veyron POS?",
    answer:
      "Veyron POS is the planned counter-sales and stock module for physical shops. It is still in development and is marked as coming soon.",
    tags: ["veyron", "pos", "counter", "stock", "coming soon"],
  },
  {
    id: "what-is-live",
    category: "Products",
    question: "Which parts are live today?",
    answer:
      "GumaKart, BayanGo, PrintAir and GumaAds are live. GumaChat, GumaPay and GumaPulse are in the MVP stage, which means a working first version is being tested before public launch. Veyron POS is in development. Product pages label the current stage so you can tell what is available before you commit.",
    tags: ["live", "status", "mvp", "development", "today"],
  },
  {
    id: "is-gumakart-free",
    category: "Pricing & billing",
    question: "Is GumaKart really free?",
    answer:
      "Yes. You can start and use GumaKart without paying for a plan. Paid modules are separate, optional, and will show their price before they are activated.",
    tags: ["free", "gumakart", "pricing", "cost"],
  },
  {
    id: "plans-and-prices",
    category: "Pricing & billing",
    question: "What are the plans and prices?",
    answer:
      "Starter is free forever. Growth is ₱899 per month, or ₱719 per month when billed annually. Pro + Live Studio is ₱2,499 per month, or ₱1,999 per month when billed annually. Annual billing saves 20%.",
    tags: ["plans", "prices", "starter", "growth", "pro", "annual", "monthly"],
  },
  {
    id: "when-are-prices-published",
    category: "Pricing & billing",
    question: "Are these prices final?",
    answer:
      "These are the current published plans. A paid plan shows its price before you activate it. If a price or feature changes, the team will confirm it before you are charged.",
    tags: ["pricing", "price", "pilot", "final", "change"],
  },
  {
    id: "auto-charge",
    category: "Pricing & billing",
    question: "Will I be charged automatically?",
    answer:
      "No plan activates without showing its price first. Starter is free. Growth and Pro are billed monthly or annually only after you choose and activate the plan.",
    tags: ["charged", "billing", "auto", "subscription", "annual"],
  },
  {
    id: "hidden-fees",
    category: "Pricing & billing",
    question: "Are there hidden fees?",
    answer:
      "The plan price is shown before activation. Annual billing is the monthly-equivalent rate shown, billed once a year. There is no surprise fee added afterward.",
    tags: ["hidden fees", "surprise", "billing", "charges", "annual"],
  },
  {
    id: "cancel",
    category: "Pricing & billing",
    question: "Can I cancel or switch plans?",
    answer:
      "You can stay on free Starter, or switch between plans as the shop changes. For cancellation or billing questions on an active plan, contact info@sggwebs.com.",
    tags: ["cancel", "switch", "stop", "billing", "plan"],
  },
  {
    id: "live-studio",
    category: "Products",
    question: "What is Live Studio?",
    answer:
      "Live Studio is part of the Pro + Live Studio plan: an HD live-selling stream overlay with a “Mine” auto-cart, plus multi-staff roles and a Taglish AI sales closer. Treat the full Live Studio feature set as part of the Pro plan, not the Starter or Growth plan.",
    tags: ["live studio", "live selling", "pro", "overlay", "auto cart"],
  },
  {
    id: "payment-methods",
    category: "Payments & delivery",
    question: "What payment methods are supported?",
    answer:
      "GumaPay is designed for GCash, Maya and QR Ph, with cash on delivery where supported. The buyer pays through the method offered on the checkout link. Payments move through licensed payment partners.",
    tags: ["payment", "gcash", "maya", "qr ph", "cod"],
  },
  {
    id: "does-guma-hold-money",
    category: "Payments & delivery",
    question: "Does GUMA hold my money?",
    answer:
      "No. Payments move through licensed payment partners. GUMA does not hold customer funds.",
    tags: ["money", "funds", "custody", "payments", "licensed"],
  },
  {
    id: "delivery-coverage",
    category: "Payments & delivery",
    question: "Where does BayanGo deliver?",
    answer:
      "BayanGo starts in Central Luzon, including Pampanga, and expands as the local rider network grows. Availability depends on the pickup and delivery area; ask the team if you are outside the current coverage.",
    tags: ["delivery", "coverage", "pampanga", "central luzon", "bayanGo"],
  },
  {
    id: "customer-list-owner",
    category: "Data, AI & privacy",
    question: "Who owns my customer list?",
    answer:
      "You do. GUMA OS is designed to keep the customer record with the merchant, not trapped inside a social page. The customer list should remain yours even if a page is suspended.",
    tags: ["customer list", "data", "ownership", "facebook", "page"],
  },
  {
    id: "facebook-suspended",
    category: "Data, AI & privacy",
    question: "What happens if my Facebook page is suspended?",
    answer:
      "The goal of GUMA OS is to keep your customer record and order history with you, separate from any single social page. If your page is suspended, your customer list should not disappear with it.",
    tags: ["facebook", "suspended", "page", "backup", "customer list"],
  },
  {
    id: "ai-approval",
    category: "Data, AI & privacy",
    question: "Does the AI send replies without my approval?",
    answer:
      "No. GumaChat drafts replies and follow-ups; the owner reviews and approves them before anything is sent. The same human-approval rule applies to AI-assisted messages inside GUMA OS.",
    tags: ["ai", "approval", "reply", "send", "human"],
  },
  {
    id: "ai-training",
    category: "Data, AI & privacy",
    question: "Is my customer data used to train AI models?",
    answer:
      "GumaChat uses the catalogue and conversation context needed to draft a reply, and messages are not sent without your approval. For a specific data, privacy or deletion request, contact info@sggwebs.com so the team can answer against your account.",
    tags: ["ai", "training", "privacy", "data", "delete"],
  },
  {
    id: "support",
    category: "Support",
    question: "How do I get help?",
    answer:
      "Email info@sggwebs.com or call +63 976 659 4357. Include your shop name, the tool involved, and a screenshot if it is an order or payment issue. Do not send full card numbers or passwords.",
    tags: ["support", "help", "contact", "email", "phone"],
  },
  {
    id: "onboarding",
    category: "Support",
    question: "Do you help me set up?",
    answer:
      "Yes. The founding-seller program includes hands-on GumaKart setup and direct access to the team for a small cohort before public launch. Email info@sggwebs.com with the subject “Founding seller cohort.”",
    tags: ["setup", "onboarding", "founding seller", "help"],
  },
  {
    id: "where-built",
    category: "Support",
    question: "Where is GUMA OS built?",
    answer:
      "GUMA OS is built in Porac, Pampanga by Sam G. Gumata and SGG IT Services (DTI Reg. No. 4217383). Before GUMA, Sam ran a print shop that sold through Facebook for 12 years.",
    tags: ["pampanga", "built", "founder", "dti", "location"],
  },
];

export default FAQS;
