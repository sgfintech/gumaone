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
  category: "Digital operating ecosystem para sa SMB",
  promise: "Isang konektadong ecosystem. Lahat ng business operation, magkakasabay.",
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
  role: { value: "Founder at CEO", placeholder: false },
  photo: { value: "/photos/founder-sam-gumata.webp", placeholder: false }, // enhanced colour portrait, 1254x1254, supplied by the founder (11 Dec 2026)
  experience: {
    value: "Labintatlong taon ang ginugol: isang unang kumpanyang bumagsak noong 2013, self-taught sa coding mula noon, at labindalawang taon na pagpapatakbo ng print shop na nagbenta sa Facebook, bago itinayo ang GUMA.",
    placeholder: false,
  },
  credentials: { value: "BS Biology, Mountain View College, Valencia City, Bukidnon, 1998. Webpreneur at technopreneur; self-taught software developer mula 2013.", placeholder: false },
  linkedin: { value: "https://www.linkedin.com/in/sggwebgroup/", placeholder: false },
  /* One line for the investor page and the deck. */
  oneLiner: "Graduate ng BS Biology sa Mountain View College (1998) na balak sanang maging doktor, nagtayo si Sam G. Gumata ng isang network marketing company noong 2013, nawalan ng halos isang milyong piso sa isang system na hindi naihatid, natutong mag-code nang sariling sikap, at ginugol ang labintatlong taon sa pagbuo ng isang tanong mula sa palengke tungo sa GUMA, na pangalan mula sa kanyang apelyido.",
  /* The short version, for the homepage founder band. */
  short: "Nag-aral ng Biology si Sam G. Gumata para maging doktor ng mga mahihirap na Pilipino, pero hindi dumating ang pera para sa medical school. Noong 2013, tinuruan siya ng isang unang kumpanyang bumagsak na magtayo ng sariling system. Isang tanong mula sa palengke ang nagtakda ng kanyang direksyon: bakit ang mahal ng sibuyas kung halos wala namang kinikita ang magsasaka? Ang GUMA, pangalan mula sa kanyang apelyido, labintatlong taon nang binubuo.",
  /* The full story, for the About page. */
  story: [
    "Gusto sanang maging doktor ni Sam G. Gumata. Kinuha niya ang Biology sa Mountain View College sa Bukidnon, nagtapos noong 1998, dahil gusto niyang tumulong sa mga mahihirap na Pilipino, ang mga pamilyang pinakamatagal maghintay at pinakamalaki ang binabayad para sa pag-aalaga. Hindi dumating ang pera para sa medical school, at kailangang mag-iba ng hugis ang pangarap.",
    "Noong 2013, itinatag niya ang PSure, Inc., isang network marketing company. Nagbayad siya ng halos isang milyong piso sa mga IT professional para buuin ang system nito. Hindi ito naihatid, at hindi lumipad ang kumpanya. Binago ng pagkabigo na iyon ang paraan ng kanyang pagtatrabaho: natutong mag-code nang sariling sikap, nagtayo ng sariling website at system, at siniguro niyang hindi na muling uasa sa iba para maipadala ang kanyang ginagawa.",
    "Mula sa palengke ang tanong sa likod ng GUMA. Tuwing bumibili siya ng pang-araw-araw na pangangailangan, bumabalik-balik sa isip niya ito: “Bakit ang mahal ng sibuyas at bawang sa palengke, samantalang hindi naman kumikita nang maayos ang mga magsasaka?” Bakit nga ba mahal sa palengke ang sibuyas at bawang kung halos wala namang kinikita ang mga magsasakang nagtatanim nito? Direct-to-consumer model ang sagot niya: tulungan ang mga magsasakang kumita nang higit, at bawasan ang binabayad ng customer.",
    "Sinubukan niya ang modelong iyon sa sariling negosyo, ang D2C Printing, na nakakahanap ng customers sa pamamagitan ng Facebook page. Doon niya nakasagupa ang problemang sinasagot ng GUMA. Nawawala ang orders sa haba ng chat. Isa-isang screenshot ang checking ng bayad. Nawawala ang mga suki. At kapag na-suspend ang page, kasama nito ang negosyo sa isang gabi lang. Hindi default na pang-growth ang maliliit na negosyo. Pang-survive lang sila sa bawat araw.",
    "Ang GUMA, pangalan mula sa apelyidong Gumata at short for Gateway to Unified Marketplace Automation, ang sagot niya: GUMA OS, isang system na nagpapatakbo ng buong negosyo. AI ang gumagawa ng mabibigat na trabaho. Nasa may-ari pa rin ang kontrol, kanya ang customer list, at puwede niyang dalhin ang data niya kahit saan.",
    "Labintatlong taon nang binubuo ang GUMA, mula sa isang tanong sa palengke noong 2013 hanggang sa isang system na ginawa sa edad na 51. Ang layunin, iyon pa rin noong Biology siya: tulungan ang mga taong pinaka-nangangailangan. Ngayon, ibig sabihin nito ang mga Filipino seller at magsasaka.",
  ],
};

export const STAGES = {
  market: { label: "In market", tone: "bg-leaf-soft text-leaf", note: "Bukas sa publiko at ginagamit na ng mga tao sa labas ng team." },
  live: { label: "Live · payments pending", tone: "bg-leaf-soft text-leaf", note: "Puwedeng gamitin ng publiko ngayon. Ginagawa pa ang payments sa licensed gateway at ang business registration, kaya wala pa itong kinikita." },
  mvp: { label: "MVP stage", tone: "bg-[#E1ECFB] text-night", note: "May gumaganang first version na at sinusubukan bago ang public launch." },
  pilot: { label: "In pilot", tone: "bg-leaf-soft text-leaf", note: "Gumagana sa limitadong pilot group na may pangalan." },
  development: { label: "In development", tone: "bg-tone-2 text-night", note: "Ginagawa pa. Hindi pa puwedeng gamitin ng lahat." },
  planned: { label: "Planned", tone: "bg-white text-slate2 ring-1 ring-tone-3", note: "Dinisenyo pa lang, hindi pa ginagawa." },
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
    function: "Madaling mahanap",
    purpose: "Presence online ng negosyo at pagkuha ng customer.",
    customer: "Mga offline at kulang pa sa digital na negosyo na walang website.",
    problem: "Maraming maliliit na negosyo ang hindi mahanap o mapagkakatiwalaan online, at ang pagpapatayo ng site ay gastos sa oras at pera na wala sila.",
    osRole: "Ang pang-akit para pumasok: libreng business website na nagdadala sa may-ari papasok sa GUMA OS.",
    stage: "mvp",
    preview: null,
  },
  {
    key: "gumakart",
    name: "GumaKart",
    icon: "/logos/icon-gumakart.png",
    function: "Magbenta",
    purpose: "Ang gateway, libreng simulan: ang storefront, order command center at customer list mo. Dito nakakabit ang bawat GUMA OS module.",
    customer: "Mga social seller at maliliit na merchant na kumukuha ng orders sa Messenger, Viber at Facebook.",
    problem: "Chat messages ang dumarating na orders at mano-mano ang pag-track, kaya may nawawalang order at hindi makita ang mga suki.",
    osRole: "Ang front door ng benta: ginagawang order, payment request at delivery request ang usapan.",
    stage: "live",
    preview: "https://kart.guma.one",
  },
  {
    key: "gumapay",
    name: "GumaPay",
    icon: "/logos/icon-gumapay.svg",
    function: "Mabayaran",
    purpose: "Nasa loob ng GumaKart: checkout links para sa GCash, Maya, QR Ph at cards, ginawa para i-match ang bawat bayad sa order nito. Dumadaan lang ang pera sa licensed partners.",
    customer: "Mga merchant na binabayaran via GCash, Maya, QR Ph, bank transfer at cash on delivery.",
    problem: "Isa-isang screenshot ang checking ng bayad, mano-mano ang pag-track ng down payments, at mahirap i-reconcile ang cash on delivery.",
    osRole: "Ang record ng pera sa ecosystem: lahat ng bayad, isang lugar. Hindi humahawak ang GUMA ng pondo ng customer.",
    stage: "mvp",
    preview: null,
  },
  {
    key: "printair",
    name: "PrintAir",
    icon: "/logos/icon-printair.png",
    function: "I-produce",
    purpose: "Nasa loob ng GumaKart: branded na packaging, labels at print, mabilis ang quote at idini-deliver.",
    customer: "Mga negosyo at organisasyong kailangan ng printing, at ang mga print supplier na nagse-serve sa kanila.",
    problem: "Kapag bibili ng print, tatawag ka sa mga shop, mano-manong paghahambing ng quote, at habol ka nang habol sa status ng production.",
    osRole: "Production on demand: packaging, label at marketing materials para sa mga merchant sa ecosystem.",
    stage: "live",
    preview: "https://printair.guma.one",
  },
  {
    key: "bayango",
    name: "BayanGo",
    icon: "/logos/icon-bayango.png",
    function: "I-deliver",
    purpose: "Nasa loob ng GumaKart: pag-book ng local rider at pag-track ng delivery, simula sa Central Luzon.",
    customer: "Mga merchant, rider at buyer sa labas ng delivery network ng malalaking city.",
    problem: "Sa text nakaayos ang deliveries sa probinsya, walang tracking, quote o proof of delivery.",
    osRole: "Fulfillment: hinahatid ang order mula sa kahit anong GUMA app hanggang pintuan ng buyer.",
    stage: "live",
    preview: "https://bayango.vercel.app",
  },
  {
    key: "kuyaeddie",
    name: "Kuya Eddie",
    icon: "/logos/icon-kuyaeddie.png",
    function: "Magdala ng demand",
    purpose: "Pasuyo at Pabili: mga errand at pagbili na ginagawa para sa household.",
    customer: "Mga household na kailangang may gumawa ng errand, bumili at kumuha ng local services.",
    problem: "Mahirap humanap ng mapagkakatiwalaang gagawa ng errand o bibili, at mahirap itong i-track.",
    osRole: "Ang demand engine: ang Pabili o Pasuyo request ng household ay nagiging benta ng lokal na GUMA merchant at trabaho ng BayanGo rider. Sa Kuya Eddie nagtatanong ang household; sa BayanGo dumadaan ang order.",
    stage: "live",
    preview: "https://kuyaeddie.guma.one",
  },
  {
    key: "aistudio",
    name: "GumaAds",
    icon: "/logos/icon-gumaads.svg",
    function: "Mag-market gamit ang AI",
    purpose: "Nasa loob ng GumaKart: product photos ang pasok, video ads, posts at flyers ang labas, sa brand mo at aprubado mo bago lumabas.",
    customer: "Mga may-ari na kailangan ng ads at posts bawat linggo pero hindi makakuha ng marketer o videographer.",
    problem: "Ang isang video ad, may bayad sa videographer at editor, kaya karamihan sa maliliit na negosyo ay ilang litrato lang ang pino-post kapag may oras, o wala talaga.",
    osRole: "Ang marketing engine ng GUMA OS: gumagawa ito ng ads mula sa mga product, presyo at litratong nasa GumaKart na, at ito ang shared AI na idinisenyong tawagan ng ibang apps.",
    stage: "live",
    preview: null,
  },
  {
    key: "gumapulse",
    name: "GumaPulse",
    icon: "/logos/icon-gumapulse.svg",
    function: "I-match ang supply at demand",
    purpose: "Nasa loob ng GumaKart: nakikita kung ano ang mauubos bago pa mangyari at inihahanda ang reorder sa supplier para i-approve mo.",
    customer: "Mga may-ari na nagre-restock base sa hula at tawag sa phone, at ang mga supplier nila.",
    problem: "Nauubos ang stock sa pinaka-abalang araw, huling nakakaalam ang supplier, at base sa pakiramdam ang order sa supplier.",
    osRole: "Ang supply side ng GUMA OS: binabasa ang benta at stock mula sa lahat ng tool, nakikita ang mauubos bago pa maubos, at kinokonekta ang may-ari sa suppliers para maka-reorder sa tamang oras. Ina-approve ng may-ari ang bawat order.",
    stage: "mvp",
    preview: null,
  },
  {
    key: "veyron",
    name: "Veyron POS",
    icon: "/logos/icon-veyron.png",
    function: "Magbenta sa counter",
    purpose: "Katabi ng GumaKart: counter checkout para sa bazaars, kiosks at tindahan, ginawa para iisang stock count lang ang kasama ng GumaKart store mo.",
    customer: "Maliliit na shop, food stall at sari-sari store na nagbebenta sa counter.",
    problem: "Sa notebook napupunta ang benta sa counter, tantiya lang ang bilang ng stock, at walang nakakaalam na wala nang item hanggang may customer na magtanong.",
    osRole: "Ang counter at ang stock count: bawat benta, sa counter man o online, galing sa isang bilang lang, at bawat isa ay naka-save sa record ng customer.",
    stage: "development",
    preview: null,
  },
  {
    key: "gumachat",
    name: "GumaChat",
    icon: "/logos/icon-gumachat.svg",
    function: "Ibalik ang customers",
    purpose: "Nasa loob ng GumaKart: iisang inbox para sa Messenger, Instagram at WhatsApp, kung saan ginagawang order ng Taglish AI drafts ang “HM po?” para i-approve mo.",
    customer: "Mga may-ari na buong araw sumasagot sa customers, riders at suppliers sa iba't ibang chat app.",
    problem: "Nakalat sa apat na app ang mga usapan, at nawawala ang mga suki dahil walang may oras para ipaalala.",
    osRole: "Ang isang inbox ng GUMA OS: binabasa ng AI agents ang purchase history ng bawat customer at gumagawa ng reminders at promos. Ina-approve ng may-ari bago may ipadala, at ang mga customer na nag-opt in lang ang tumatanggap.",
    stage: "mvp",
    preview: null,
  },
];

/* The job each tool does, as the hero picture labels it. */
const JOBS = {
  gumakart: "Magbenta online", veyron: "Magbenta sa counter", gumapay: "Mabayaran", bayango: "I-deliver",
  printair: "Mag-restock ng supplies", aistudio: "Mag-market", gumachat: "Ibalik sila", gumapulse: "I-match ang supply at demand",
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
    "Live at puwedeng gamitin ng publiko ang GumaKart, PrintAir, BayanGo at GumaAds, gayundin ang Kuya Eddie, ang household app na itinayo sa GUMA OS. Ginagawa pa ang payments sa licensed gateway at ang business registration.",
    "Nasa MVP stage ang GumaPay, GumaPulse at GumaChat: may gumaganang first version na sinusubukan bago ang public launch. Ginagawa pa ang Veyron POS.",
    "Founder team na may labindalawang taon ng print at online-selling operations sa Pampanga.",
  ],
  notYet: [
    "Isang shared GUMA account sa lahat ng tools.",
    "Shared wallet o payment system. Anumang payment o remittance feature ay dadaan sa licensed partners.",
    "Public launch ng tatlong tool na nasa MVP stage, at ng Veyron POS.",
    "Verified na revenue, bilang ng merchant o pilot results na puwedeng i-publish.",
  ],
};

/* Public MSME counts. Definitions and years differ by country. */
export const DTI_URL = "https://dti.gov.ph/resources/msme-statistics";
