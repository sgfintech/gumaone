/*
  The Guma One app registry: single source of truth for the landing page.

  Every card on the home page, every footer link and the sitemap-ish lists
  come from here. To add an app: append an object; to relaunch one: change
  `status` and `url`. Photos are Pexels CDN URLs (free licence); each card
  falls back to a brand gradient if the image cannot load.

  status: "live" | "beta" | "mvp" | "building" | "soon"
*/

/* 4:3 crop at a card-friendly size so thumbnails load fast on mobile data. */
/* Photos are served from /photos (run `npm run photos` once to download them as WebP);
   if a local copy is missing, Photo falls back to the Pexels CDN URL in `remote`. */
export const pexelsRemote = (id, w = 800) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${Math.round(w * 0.75)}`;
export const pexels = (id, w = 800) => `/photos/${id}-${w}.webp`;
export const remoteFor = (src) => {
  const m = /\/photos\/(\d+)-(\d+)\.webp/.exec(src || "");
  return m ? pexelsRemote(m[1], Number(m[2])) : src;
};

export const STATUS = {
  live: { label: "Live", tone: "bg-white text-ink" },
  beta: { label: "Beta", tone: "bg-white text-ink" },
  building: { label: "In development", tone: "bg-white/90 text-ink" },
  mvp: { label: "MVP", tone: "bg-white/90 text-ink" },
  soon: { label: "Coming soon", tone: "bg-ink text-white" },
};

export const CATEGORIES = [
  { key: "all", label: "Lahat ng apps", icon: "LayoutGrid" },
  { key: "commerce", label: "Commerce", icon: "ShoppingBag" },
  { key: "marketplace", label: "Marketplaces", icon: "Store" },
  { key: "logistics", label: "Logistics", icon: "Bike" },
  { key: "print", label: "Print", icon: "Printer" },
  { key: "intelligence", label: "Intelligence", icon: "BrainCircuit" },
];

export const APPS = [
  {
    key: "gumakart",
    pitch: "Gawing checkout ang chat, at gawing tunay na negosyo ang seller.",
    forWhom: "tindahan",
    name: "GumaKart",
    category: "commerce",
    categoryLabel: "Commerce platform",
    tagline: "Gawing scalable commerce ang social selling mo.",
    description: "Nagme-message na sa iyo ang customers mo sa Messenger, Instagram at WhatsApp. Ginagawang order, payment link at delivery ng GumaKart ang mga chat na iyon, nang hindi ka lumalabas sa mga app na pinagbebentahan mo na.",

    status: "live",
    url: "https://kart.guma.one",
    image: pexels(37212313),
    alt: "May-ari ng tindahan na gumagamit ng phone sa loob ng maliit na lokal na tindahan",
    credit: "Micomedel / Pexels",
    gradient: "from-teal-600 to-emerald-800",
    featured: true,
  },
  {
    key: "kuyaeddie",
    pitch: "Lokal na tulong na mabe-book, kahit galing abroad.",
    forWhom: "bahay",
    name: "Kuya Eddie",
    category: "marketplace",
    categoryLabel: "On-demand services",
    tagline: "Mga trusted na serbisyo, direktang konektado sa pamilya.",
    description: "Kinokonekta ang mga household at OFW sa mga lokal na service provider para sa pang-araw-araw na pangangailangan, kasama ang planadong vouchers na may tiyak na gamit para mas may pananagutan ang tulong sa pamilya.",
    status: "live",
    url: "https://kuyaeddie.guma.one",
    image: pexels(7347538),
    alt: "Technician na nagseserbisyo ng split-type air conditioner",
    credit: "Richard Low Hong / Pexels",
    gradient: "from-sky-600 to-indigo-800",
    featured: true,
  },
  {
    key: "printair",
    pitch: "Dalhin ang mga bumibili ng print nang direkta sa tamang supplier.",
    forWhom: "tindahan",
    name: "PrintAir",
    category: "print",
    categoryLabel: "Print marketplace",
    tagline: "Commercial printing, walang gulo sa paghahanap ng supplier.",
    description: "Direktang kinokonekta ang mga negosyo sa mga print provider sa pamamagitan ng mas malinaw na job specifications, kompetitibong quotations at mas simpleng order coordination.",
    status: "live",
    url: "https://printair.guma.one",
    image: pexels(9550363),
    alt: "Industrial na printing machine na nagpoproseso ng papel",
    credit: "Criiv / Pexels",
    gradient: "from-rose-500 to-orange-700",
  },
  {
    key: "gumaprint",
    pitch: "Bigyan ang mga print business ng tools para lumaki nang kumikita.",
    forWhom: "tindahan",
    name: "GumaPrint",
    category: "print",
    categoryLabel: "Print SaaS (PMOS)",
    tagline: "Ang operating system para sa mga independent print shop.",
    description: "Quotes, jobs at customer follow-up sa isang lugar lang, para mas kaunting oras sa paperwork at mas maraming oras sa printing ang maliit na print shop.",

    status: "building",
    url: null, // frontdesk.guma.one does not resolve (checked 9 Dec 2026)
    image: "/logos/gumaprint.png",
    alt: "Printer na may hawak na bagong print na papel sa tabi ng press",
    credit: "Shkrabaanthony / Pexels",
    gradient: "from-amber-500 to-red-700",
  },
  {
    key: "veyron",
    pitch: "Enterprise-grade na kontrol para sa pang-araw-araw na merchant.",
    forWhom: "tindahan",
    name: "Veyron POS",
    category: "commerce",
    categoryLabel: "Point of sale",
    tagline: "Mas matalinong checkout. Mas malinaw na inventory. Mas malakas na margin.",
    description: "Point of sale at stock tracking para sa maliliit na shop at food stall, nang walang gastos at komplikasyon ng enterprise systems.",

    status: "building",
    url: null, // veyronpos.guma.one does not resolve (checked 9 Dec 2026)
    image: pexels(12935081),
    alt: "Cashier na gumagamit ng touchscreen point-of-sale terminal",
    credit: "iMin Technology / Pexels",
    gradient: "from-slate-700 to-slate-900",
  },
  {
    key: "bayango",
    pitch: "Ikonekta ang mga komunidad na kulang sa serbisyo sa commerce.",
    forWhom: "kalsada",
    name: "BayanGo",
    category: "logistics",
    categoryLabel: "Delivery & mobility",
    tagline: "Lokal na delivery infrastructure sa labas ng malalaking city.",
    description: "Abot-kayang lokal na delivery para sa merchants, riders at households sa labas ng malalaking city, para maabot ng seller sa Porac ang buyer sa katabing bayan.",

    status: "live",
    url: "https://bayango.vercel.app", // bayango.guma.one has no DNS record yet (checked 9 Dec 2026)
    image: "/logos/bayango-logo-lockup.png",
    alt: "Delivery rider na dumadaan sa flower shop sa Manila",
    credit: "Visionsofnico / Pexels",
    gradient: "from-lime-600 to-green-800",
  },
  {
    key: "rekta",
    pitch: "Paikliin ang supply chain. Mas maraming value na nababahagi.",
    forWhom: "bahay",
    name: "REKTA",
    category: "marketplace",
    categoryLabel: "D2C marketplace",
    tagline: "Direkta mula sa producer papunta sa mga Filipino household.",
    description: "Gumawa ng direct-to-consumer channel kung saan naaabot ng producers ang buyers nang mas kaunti ang unnecessary markup, transparent ang sourcing at commercially viable ang fulfillment.",
    status: "soon",
    url: null, // rekta.guma.one does not resolve (checked 9 Dec 2026)
    image: "/logos/rekta.png",
    alt: "Mga street vendor na nagbebenta ng taho sa Taal, Batangas",
    credit: "Meetjoeblack / Pexels",
    gradient: "from-fuchsia-600 to-purple-800",
  },
  {
    key: "seafoodsgo",
    pitch: "Mas magandang market access para sa mangingisda. Mas sariwang supply para sa buyer.",
    forWhom: "bahay",
    name: "Seafoods GO",
    category: "marketplace",
    categoryLabel: "Fresh-catch marketplace",
    tagline: "Mula sa huli sa dagat hanggang sa customer.",
    description: "Direktang kinokonekta ang mga fishing community sa households, restaurants at hotels, kasama ang transparent sourcing at planadong quality-controlled distribution.",
    status: "soon",
    url: null, // seafoodsgo.guma.one does not resolve (checked 9 Dec 2026)
    image: "/logos/seafoodsgo.png",
    alt: "Mangingisdang may hawak na sariwang isda, Pilipinas",
    credit: "Khurt Create / Pexels",
    gradient: "from-cyan-600 to-blue-800",
  },
  {
    key: "farmmer",
    pitch: "Bigyan ang magsasaka ng kita mula sa market, hindi lang sa farmgate.",
    forWhom: "bahay",
    name: "FARMMER",
    category: "marketplace",
    categoryLabel: "Agri-commerce",
    tagline: "Mas direktang market para sa agrikultura ng Pilipinas.",
    description: "Kinokonekta ang mga magsasaka at cooperative sa demand ng consumer at negosyo, gamit ang consolidated orders at transparent sourcing para mapabuti ang market access.",
    status: "soon",
    url: null,
    image: "/logos/farmmer.png",
    alt: "Filipinong magsasaka sa palayan",
    credit: "Dave / Pexels",
    gradient: "from-green-600 to-emerald-900",
  },
  {
    key: "abios",
    pitch: "Praktikal na AI na nagpapalakas sa negosyong pinangungunahan ng tao.",
    forWhom: "makina",
    name: "GUMA ABIOS",
    category: "intelligence",
    categoryLabel: "AI business operating system",
    tagline: "Shared intelligence. Tao ang may pananagutan.",
    description: "Bumuo ng AI-capable na operations layer para sa workflows, insights at paulit-ulit na gawain ng merchant, habang tao pa rin ang may pananagutan sa mahahalagang desisyon.",
    status: "building",
    url: null,
    image: "/logos/abios.png",
    alt: "Abstract na asul na light trails sa madilim na background",
    credit: "Ian Panelo / Pexels",
    gradient: "from-indigo-700 to-slate-950",
    featured: true,
  },
  {
    key: "gumachat",
    pitch: "Lahat ng chat sa isang lugar, may AI agent na sumusunod-up.",
    forWhom: "makina",
    name: "GumaChat",
    category: "intelligence",
    categoryLabel: "AI chat for business",
    tagline: "Isang chat para sa buong negosyo.",
    description: "Pinagsasama sa isang inbox ang chat ng customer, rider at supplier at ang mga GUMA OS app. Ang AI agents ang gumagawa ng draft na replies, reminders at promo messages mula sa purchase history ng bawat customer sa GumaKart at Veyron POS. Ina-approve ng may-ari bago may ipadala, at ang mga customer na nag-opt in lang ang tumatanggap.",
    status: "mvp",
    url: null,
    image: "/logos/icon-gumachat.svg", // placeholder mark until the final GumaChat logo is ready
    alt: "GumaChat icon",
    gradient: "from-teal-500 to-sky-900",
  },
  {
    key: "gumadial",
    pitch: "Gawing sulit ang bawat usapan sa customer.",
    forWhom: "makina",
    name: "GumaDial",
    category: "intelligence",
    categoryLabel: "AI predictive dialer",
    tagline: "Business communications na may tulong ng AI.",
    description: "Isasama sa isang planadong workflow ang inbound at outbound calling, virtual numbers at AI-assisted lead handling para sa lumalaking service at sales team.",
    status: "building",
    url: null,
    image: "/logos/gumadial.png",
    alt: "Call-center agent na may suot na headset",
    credit: "Mikhail Nilov / Pexels",
    gradient: "from-violet-600 to-indigo-900",
  },
  {
    key: "gumaweb",
    pitch: "Tulungan ang mga offline na negosyo na mahanap at mabenta online.",
    forWhom: "makina",
    name: "GUMAweb",
    category: "intelligence",
    categoryLabel: "Claim-your-website",
    tagline: "Digital storefront para sa bawat lokal na negosyo.",
    description: "Tinutulungan ang mga kulang sa serbisyong merchant na magkaroon ng kredible na online presence at ikonekta ito sa inquiries ng customer, commerce tools at darating pang direct sales.",
    status: "building",
    url: null,
    image: "/logos/gumaweb.png",
    alt: "Mga kamay na nagta-type sa laptop na may online store sa screen",
    credit: "Shoper / Pexels",
    gradient: "from-sky-500 to-cyan-800",
  },
  {
    key: "aistudio",
    pitch: "Ads na dati kailangan ng videographer, mula sa isang prompt.",
    forWhom: "makina",
    name: "GumaAds",
    category: "intelligence",
    categoryLabel: "AI marketing studio",
    tagline: "Video ads at posts mula sa isang prompt.",
    description: "Mag-type ng isang linya tungkol sa gusto mong ibenta. Binuo ang GumaAds para gawing short video ad at isang linggong posts iyon, mula sa sarili mong products, prices at photos. Ikaw ang nag-a-approve ng lahat bago lumabas.",

    status: "live",
    url: null,
    image: "/logos/aistudio.png",
    alt: "Kumikinang na asul na optical fibres",
    credit: "Gstudio / Pexels",
    gradient: "from-pink-500 to-rose-800",
  },
  {
    key: "gumapay",
    pitch: "Mabayaran, ma-check at ma-settle sa isang lugar.",
    forWhom: "makina",
    name: "GumaPay",
    category: "commerce",
    categoryLabel: "Payments",
    tagline: "Bawat bayad, verified at recorded.",
    description: "Isang record ng bawat bayad na natatanggap ng merchant sa lahat ng GUMA app: GCash, Maya, QR Ph, bank transfer at cash on delivery, kasama ang down payments at payouts. Sa licensed payment partners lang dumadaan ang pera; hindi humahawak ang GUMA ng pondo ng customer.",
    status: "building",
    url: null,
    image: "/logos/icon-gumapay.svg",
    alt: "GumaPay logo",
    credit: "",
    gradient: "from-orange-500 to-blue-900",
  },
  {
    key: "gumapulse",
    pitch: "Supply na sabay sa demand, automatic.",
    forWhom: "makina",
    name: "GumaPulse",
    category: "intelligence",
    categoryLabel: "Supply and demand automation",
    tagline: "Huwag maubusan sa pinaka-abalang araw.",
    description: "Binabasa ang mabenta at ang nasa stock sa lahat ng GUMA tool, nakikita ang mauubos bago pa maubos, at inihahanda ang reorder sa suppliers para i-approve ng may-ari. Supply at demand, konektado.",
    status: "building",
    url: null,
    image: "/logos/icon-gumapulse.svg",
    alt: "GumaPulse logo",
    credit: "",
    gradient: "from-lime-500 to-teal-800",
  },
  {
    key: "gumalo",
    pitch: "Mas matalinong pagbili. Mas magandang pagbenta. Mas direktang access.",
    forWhom: "bahay",
    name: "GUMALO",
    category: "marketplace",
    categoryLabel: "AI-assisted marketplace",
    tagline: "AI-capable na marketplace na nakasentro sa value ng buyer.",
    description: "Plano para sa multi-category na marketplace na may transparent na paghahambing ng delivered price, seller intelligence at direktang channel para sa lokal na producer.",
    status: "soon",
    url: null,
    image: "/logos/gumalo.webp",
    alt: "GUMALO brand logo",
    gradient: "from-orange-500 to-purple-700",
  },
  {
    key: "rektafuel",
    pitch: "Direktang ikonekta ang commercial fuel buyers sa suppliers.",
    forWhom: "tindahan",
    name: "REKTAFuel",
    category: "marketplace",
    categoryLabel: "Fuel sourcing marketplace",
    tagline: "Direktang fuel sourcing para sa mga negosyo.",
    description: "In-development na B2B fuel sourcing platform na dinisenyo para ikonekta ang commercial buyers sa qualified suppliers, gawing simple ang quotations at gawing mas transparent ang procurement, ayon sa applicable regulations.",
    status: "building",
    url: null,
    image: "/logos/REKTAFuel AI Energy Logo.png",
    alt: "REKTAFuel brand logo",
    gradient: "from-orange-600 to-red-800",
  },
  {
    key: "solarekta",
    pitch: "Gawing mas malinaw ang desisyon sa solar bago gumastos.",
    forWhom: "bahay",
    name: "SOLARekta",
    category: "marketplace",
    categoryLabel: "Solar advisory marketplace",
    tagline: "AI-assisted na payo sa solar. Tao ang nagle-lead sa installation.",
    description: "Tingnan kung magkano ang matitipid ng solar sa bahay o shop mo, ihambing nang tabi-tabi ang proposals ng installers at direktang kausapin ang qualified installers. Walang pangakong guaranteed returns.",

    status: "building",
    url: null,
    image: "/logos/solarekta.png",
    alt: "Mga solar panel na nakakabit sa bubong",
    gradient: "from-lime-600 to-emerald-800",
  },
];

// The moving app showcase uses real-world photography, never brand logos.
// These are local photos included in /public/photos; replace provisional images
// for REKTAFuel and SOLARekta with licensed, category-specific photos when available.
export const MARQUEE_PHOTOS = {
  gumakart: pexels(37212313),
  kuyaeddie: pexels(7347538),
  printair: pexels(9550363),
  gumaprint: pexels(9550363),
  veyron: pexels(12935081),
  bayango: "/photos/bayango-rider-800.webp",
  rekta: pexels(37441565),
  seafoodsgo: pexels(23106805),
  farmmer: pexels(36033665),
  abios: pexels(9174687),
  gumadial: pexels(7681120),
  gumaweb: pexels(17485352),
  aistudio: pexels(8640331),
  gumalo: pexels(17485352),
  rektafuel: pexels(36006125),
  solarekta: pexels(36033665),
};

export const MARQUEE_LOGOS = {
  gumakart: "/logos/marquee-gumakart.webp",
  kuyaeddie: "/logos/marquee-kuyaeddie.webp",
  printair: "/logos/marquee-printair.webp",
  gumalo: "/logos/marquee-gumalo-h.webp",
  gumaprint: "/logos/marquee-gumaprint.webp",
  veyron: "/logos/marquee-veyron.webp",
  bayango: "/logos/marquee-bayango-wordmark.webp",
  rekta: "/logos/marquee-rekta.webp",
  seafoodsgo: "/logos/marquee-seafoodsgo.webp",
  farmmer: "/logos/marquee-farmmer.webp",
  abios: "/logos/marquee-abios.webp",
  gumadial: "/logos/marquee-gumadial.webp",
  gumaweb: "/logos/marquee-gumaweb.webp",
  aistudio: "/logos/marquee-gumaads.svg",
  rektafuel: "/logos/marquee-rektafuel.webp",
  solarekta: "/logos/marquee-solarekta.webp",
};

/*
  The intelligent tools of GUMA OS (the register in company.js is the source of truth). GumaWeb is paused from the site for now.
  Kuya Eddie is a household app built on GUMA OS: not a tool, and not an upcoming concept either.
  Everything else in APPS is an upcoming app: shown, but quietly.
  `roles` drives the "What do you do?" filter on the home page.
*/
export const CORE_APPS = [
  { key: "gumakart", name: "GumaKart", role: "Social commerce", icon: "/logos/icon-gumakart.png", roles: ["sell"] },
  { key: "veyron", name: "Veyron POS", role: "Point of sale at stock", icon: "/logos/icon-veyron.png", roles: ["sell"] },
  { key: "aistudio", name: "GumaAds", role: "AI video ads at posts", icon: "/logos/icon-gumaads.svg", roles: ["sell", "behind"] },
  { key: "gumachat", name: "GumaChat", role: "Isang chat, may AI follow-up", icon: "/logos/icon-gumachat.svg", roles: ["sell", "behind"] },
  { key: "printair", name: "PrintAir", role: "On-demand na printing", icon: "/logos/icon-printair.png", roles: ["sell"] },
  { key: "gumapay", name: "GumaPay", role: "Payments at verification", icon: "/logos/icon-gumapay.svg", roles: ["sell", "behind"] },
  { key: "gumapulse", name: "GumaPulse", role: "Automation ng supply at demand", icon: "/logos/icon-gumapulse.svg", roles: ["sell", "behind"] },
  { key: "bayango", name: "BayanGo", role: "Delivery at fulfillment", icon: "/logos/icon-bayango.png", roles: ["road", "behind"] },
];
export const CORE_KEYS = new Set(CORE_APPS.map((c) => c.key));
export const HOUSEHOLD_KEYS = new Set(["kuyaeddie"]);
const PAUSED_KEYS = new Set(["gumaweb"]);
export const UPCOMING_APPS = APPS.filter((a) => !CORE_KEYS.has(a.key) && !HOUSEHOLD_KEYS.has(a.key) && !PAUSED_KEYS.has(a.key));

/* "Para kanino" groups used by the editorial app list on the home page. */
export const FOR_WHOM = [
  { key: "tindahan", label: "Para sa mga seller", sub: "Kung nagbebenta ka online, sa palengke o mula sa print shop" },
  { key: "bahay", label: "Para sa bahay at pamilya", sub: "Serbisyo, pagkain at remittance na dumarating sa pintuan" },
  { key: "kalsada", label: "Nasa kalsada", sub: "Ang logistics na nagdadala ng lahat ng ito" },
  { key: "makina", label: "Nasa likod ng lahat", sub: "Ang engine, ang intelligence at ang sariling tools ng Guma One" },
];

export const appsByCategory = (key) =>
  key === "all" ? APPS : APPS.filter((a) => a.category === key);

export const searchApps = (q) => {
  const s = q.trim().toLowerCase();
  if (!s) return APPS;
  return APPS.filter((a) =>
    [a.name, a.tagline, a.description, a.categoryLabel, a.category].join(" ").toLowerCase().includes(s)
  );
};

export const liveApps = () => APPS.filter((a) => a.url);
