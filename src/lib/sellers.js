/*
  Merchant-facing pages: the homepage (/) and one page per tool (/sellers/:key). Investors have their own
  /investors page. Copy source: docs/TOOL_PAGES_COPY.md in the GumaOne_3.1 workspace.

  Rules: register names only (PrintAir, GumaAds, GumaChat; GumaWeb paused; Kuya Eddie is the household
  app), every feature carries a status, and only claims GUMA can back. Money moves only through licensed
  partners; GUMA does not hold customer funds.

  status: "live" | "mvp" | "coming". Planned paid add-ons (built after the pre-seed round) are "coming".
*/

export const FEATURE_STATUS = {
  live: { label: "Live", tone: "bg-leaf-soft text-leaf" },
  mvp: { label: "MVP", tone: "bg-[#E1ECFB] text-night" },
  coming: { label: "Coming", tone: "bg-tone-2 text-slate2" },
};

export const SELLER_TOOLS = {
  gumakart: {
    key: "gumakart",
    badge: "Part of GUMA OS · Built for Philippine social sellers",
    headline: "Turn Facebook comments and Messenger chats into orders.",
    sub: "Stop answering “HM?” by hand at 2 AM. GumaKart turns a chat into an order with a checkout link, so the buyer sees the price, pays and gives the address in one go.",
    cta: { label: "Open GumaKart, free", href: "https://kart.guma.one" },
    small: { text: "Free to start · No coding · Works on your phone" },
    problemTitle: "Selling on social media shouldn't feel like a 24-hour typing job.",
    problems: [
      ["Sales go cold in the inbox", "Buyers ask “how much?” and leave before you finish typing the details."],
      ["Screenshot chaos", "Checking GCash receipts and copying addresses into delivery apps eats your evenings."],
      ["You don't own your customers", "If your Facebook page is suspended, your customer list goes with it."],
    ],
    featuresTitle: "What GumaKart does",
    features: [
      ["A checkout link for every order", "Price, variants, address and payment in one link.", "live"],
      ["Your customer list, kept", "Every buyer saved to your customer record, so payday regulars aren't lost in the scroll.", "coming"],
      ["Comment-to-checkout", "A comment like “MINE” sends the buyer a checkout link.", "coming"],
      ["Payment matched by GumaPay", "Each payment matched to its order through licensed partners.", "coming"],
      ["One-tap rider booking with BayanGo", "Book the rider straight from the paid order.", "coming"],
    ],
    steps: ["Add your products.", "Share your GumaKart link in your bio, posts or live.", "Get notified of each order, pack it and send it."],
    note: "Pricing will be published once it is set from pilot results.",
    closing: { title: "Ready for your next payday rush?", label: "Open GumaKart, free", href: "https://kart.guma.one" },
  },
  printair: {
    key: "printair",
    badge: "Part of GUMA OS · Packaging and print for Philippine small businesses",
    headline: "Custom stickers, boxes and packaging, quoted fast and delivered.",
    sub: "Stop chasing print shops on Messenger. PrintAir shows the price, checks your file and follows your job until it is done.",
    cta: { label: "Get a quote", href: "https://printair.guma.one" },
    problemTitle: "Why does getting packaging printed still feel like a full-time job?",
    problems: [
      ["Days of back-and-forth", "Just to get a price for 100 stickers."],
      ["Costly mistakes", "Blurry logos, wrong bleed and faded colours that ruin the unboxing."],
      ["High minimums", "Bulk orders, and booking your own pickup."],
    ],
    featuresTitle: "What PrintAir does",
    features: [
      ["Clear pricing", "Pick the product, size and finish and see the price.", "live"],
      ["File check before printing", "Resolution and bleed checked, with a proof to approve.", "coming"],
      ["Job tracking", "Follow each job from order to finished print.", "coming"],
      ["Restock reminders from GumaPulse", "GumaPulse sees your boxes and labels running low and lines up the PrintAir reorder for you to approve.", "coming"],
      ["Delivery by BayanGo", "Finished prints delivered to your door.", "coming"],
    ],
    extra: { title: "Popular with small sellers", items: ["Labels for jars, pouches and cups", "Mailer boxes", "Food-grade boxes and bags", "Thank-you cards that bring buyers back", "Thermal waybills and tarpaulins"] },
    steps: ["Choose the product and upload your design.", "Approve the proof and pay through licensed partners.", "Receive your prints."],
    closing: { title: "Upgrade your packaging before your next restock.", label: "Get a quote", href: "https://printair.guma.one" },
  },
  bayango: {
    key: "bayango",
    badge: "Part of GUMA OS · Local delivery for provincial sellers",
    headline: "Book a local rider without retyping a single address.",
    sub: "BayanGo books riders in the provinces the big courier apps serve least, starting in Central Luzon.",
    cta: { label: "Book a delivery", href: "https://bayango.vercel.app" },
    problemTitle: "Shipping shouldn't eat your margin or freeze your cash.",
    problems: [
      ["Copying addresses by hand", "From chat into delivery apps, which causes wrong drop-offs and wasted rider fees."],
      ["Provincial routes cost more", "Pampanga, Bulacan, Nueva Ecija and Tarlac are slower and dearer with national couriers."],
      ["Slow COD remittances", "Waiting 7 to 14 days for your cash-on-delivery money stalls your restock budget."],
    ],
    featuresTitle: "What BayanGo does",
    features: [
      ["Local rider booking", "With tracking for the buyer.", "live"],
      ["Buyer updates", "SMS or Messenger when the rider is assigned and on the way.", "coming"],
      ["Faster COD remittance", "Through a licensed partner; GUMA does not hold customer funds.", "coming"],
      ["Multi-drop routes", "Several deliveries batched into one run.", "coming"],
      ["Booking from a GumaKart order", "Address, pin and notes filled in for you.", "coming"],
    ],
    extra: { title: "Delivery modes", items: ["Same-day local delivery", "Provincial relay (coming)"] },
    steps: ["Enter the pickup and drop-off.", "A local rider is booked.", "Your buyer follows the delivery to the door."],
    closing: { title: "Ship faster and keep customers coming back.", label: "Book a delivery", href: "https://bayango.vercel.app" },
  },
  gumapay: {
    key: "gumapay",
    badge: "Part of GUMA OS · Payments matched to orders, through licensed partners",
    headline: "Stop checking GCash screenshots.",
    sub: "GumaPay is built to give every order its own QR Ph code and mark it paid when the money arrives. Every payment matched to its order, nothing to cross-check. Money moves only through licensed payment partners; GUMA does not hold customer funds.",
    cta: { label: "Join the GumaPay waitlist", to: "/waitlist/gumapay" },
    problemTitle: "Manual payment tracking quietly costs you hours, and money.",
    problems: [
      ["Edited screenshots", "They slip through during the payday rush."],
      ["Matching transfers to chats", "It takes hours every night."],
      ["Down payments tracked by hand", "For custom and made-to-order goods."],
    ],
    featuresTitle: "What GumaPay is built to do",
    features: [
      ["A QR Ph code per order", "The order is marked Paid automatically when the money arrives.", "mvp"],
      ["Down-payment and balance links", "For print, cakes and made-to-order goods.", "mvp"],
      ["One daily view", "Cleared e-wallet payments and pending COD in one summary.", "coming"],
      ["Supplier and rider payouts", "Only through the licensed partner's own payout product.", "coming"],
    ],
    steps: ["Join the waitlist.", "Connect your payout account through the licensed partner.", "Share a QR Ph code with each order and let GumaPay mark it paid."],
    closing: { title: "Get paid without the screenshots.", label: "Join the GumaPay waitlist", to: "/waitlist/gumapay" },
  },
  aistudio: {
    key: "aistudio",
    badge: "Part of GUMA OS · AI marketing studio",
    headline: "One product photo in, a week of ads out.",
    sub: "Type what you want to sell. GumaAds is built to turn it into a short video ad and posts, made from your own products, prices and photos. You approve everything before it goes out.",
    cta: { label: "Ask about GumaAds", href: "mailto:info@sggwebs.com?subject=GumaAds" },
    problemTitle: "Great products fail online when content moves too slowly.",
    problems: [
      ["Content costs too much", "Photographers and video editors eat the ad budget."],
      ["Foreign AI sounds awkward in Filipino", "And doesn't know payday promos or “mine” culture."],
    ],
    featuresTitle: "What GumaAds does",
    features: [
      ["Short video ads from one prompt", "Made from your own products and prices.", "live"],
      ["Cleaner product photos", "Background and lighting fixed.", "coming"],
      ["A payday campaign in one click", "Posts, scripts and broadcast copy before the 15th and 30th.", "coming"],
      ["Taglish voiceovers", "Ads that sound local.", "coming"],
      ["Publish straight to Facebook and TikTok", "Needs platform approval.", "coming"],
    ],
    steps: ["Pick a product or type what you want to sell.", "Choose a video, photos or a payday campaign.", "Approve it and post."],
    closing: { title: "Look like a big brand on a small budget.", label: "Ask about GumaAds", href: "mailto:info@sggwebs.com?subject=GumaAds" },
  },
  gumachat: {
    key: "gumachat",
    badge: "Part of GUMA OS · One chat for the whole business",
    headline: "Answer every customer, even at 1 AM.",
    sub: "Customers browse between 9 PM and 1 AM; if nobody answers, they buy from the next shop. GumaChat puts customers, riders and suppliers in one inbox, and its AI agent drafts replies and follow-ups from your prices and each customer's history. You approve before anything is sent.",
    cta: { label: "Ask about GumaChat", href: "mailto:info@sggwebs.com?subject=GumaChat" },
    problemTitle: "Late replies lose sales.",
    problems: [
      ["Chats in four apps", "Customers, riders and suppliers, each in a different place."],
      ["Nobody answers at night", "And the buyer moves on to the next shop."],
      ["Regulars drift away", "Because nobody has time to remind them."],
    ],
    featuresTitle: "What GumaChat is built to do",
    features: [
      ["One inbox", "Customer, rider and supplier chats in one place.", "mvp"],
      ["Drafted replies in Taglish", "From your catalogue and FAQs, for you to approve.", "mvp"],
      ["Follow-ups that bring regulars back", "“Back in stock,” payday promos and “we miss you,” sent only to customers who opted in.", "coming"],
      ["Drops the GumaKart checkout link", "When the buyer is ready.", "coming"],
    ],
    steps: ["Connect your chats.", "Let the agent draft replies and follow-ups.", "Approve, send and watch the replies come in."],
    closing: { title: "Never leave a buyer waiting.", label: "Ask about GumaChat", href: "mailto:info@sggwebs.com?subject=GumaChat" },
  },
};

/* The seller homepage (section 9 of the copy doc). */
export const SELLER_HOME = {
  headline: "Sell in chat, get paid and ship, all from GumaKart.",
  sub: "Keep selling on Messenger, Facebook and TikTok. Start free with GumaKart, your storefront and order command center, then turn on built-in modules when you need them: GumaChat for Taglish replies, GumaPay for payment links and BayanGo for local riders.",
  small: { text: "Built in Pampanga · Made for GCash, Maya & local delivery" },
  problems: [
    ["Missed chats = lost sales", "A buyer waits too long, then buys from the next shop. You lose the sale while you sleep."],
    ["Manual order tracking = mistakes and delays", "Orders live in notebooks, screenshots and memory. Something always slips."],
    ["Payment screenshots everywhere", "Every GCash receipt has to be checked by hand."],
    ["Customer list at risk", "One suspended Facebook page can take your entire customer list with it."],
  ],
  core: [["gumakart", "live"], ["gumachat", "mvp"], ["gumapay", "mvp"]],
  addons: [
    ["gumakart", "live"],
    ["gumachat", "mvp"],
    ["gumapay", "mvp"],
    ["bayango", "live"],
    ["aistudio", "live"],
    ["printair", "live"],
    ["gumapulse", "mvp"],
    ["veyron", "coming"],
  ],
  compare: [
    ["Customer chats", "Typed by hand, day and night", "GumaChat drafts · you approve", "mvp"],
    ["Orders & payments", "Forms + GCash screenshots", "Matched automatically", "mvp"],
    ["Delivery", "Separate courier chats", "Booked and tracked in one place", "live"],
    ["Customer list", "Lives on a Facebook page", "Yours, forever", "coming"],
  ],
  builtFor: [
    ["Built where social selling happens", "We didn’t design this in a boardroom in Manila or Singapore. We built it where social selling actually happens."],
    ["Phone-first and GCash-first", "Built for the way Filipino sellers really work: phone-first, GCash-first, and local."],
    ["Taglish and relationship-driven", "Local language, local habits and local trust, not a foreign playbook."],
  ],
};
