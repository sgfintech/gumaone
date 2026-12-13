/*
  Merchant-facing pages: the homepage (/) and one page per tool (/sellers/:key). Investors have their own
  /investors page. Copy source: docs/TOOL_PAGES_COPY.md in the GumaOne_3.1 workspace.

  Rules: register names only (PrintAir, GumaAds, GumaChat; GumaWeb paused; Kuya Eddie is the household
  app), every feature carries a status, and only claims GUMA can back. Money moves only through licensed
  partners; GUMA does not hold customer funds.

  status: "live" | "mvp" | "coming". Planned paid add-ons (built after the seed round) are "coming".
*/

export const FEATURE_STATUS = {
  live: { label: "Live", tone: "bg-leaf-soft text-leaf" },
  mvp: { label: "MVP", tone: "bg-[#E1ECFB] text-night" },
  coming: { label: "Coming", tone: "bg-tone-2 text-slate2" },
};

export const SELLER_TOOLS = {
  gumakart: {
    key: "gumakart",
    badge: "Bahagi ng GUMA OS · Para sa Philippine social sellers",
    headline: "Gawing order ang Facebook comments at Messenger chats.",
    sub: "Tigilan na ang mano-manong pagsagot sa “HM?” ng 2 AM. Ginagawang order ng Guma Kart ang isang chat gamit ang checkout link, kaya makikita ng buyer ang presyo, makakabayad at makakapagbigay ng address nang isang beses lang.",
    cta: { label: "Buksan ang Guma Kart, libre", href: "https://kart.guma.one" },
    small: { text: "Libreng simulan · No coding · Gumagana sa phone mo" },
    problemTitle: "Ang pagbebenta sa social media ay hindi dapat maging 24-hour typing job.",
    problems: [
      ["Nalalamig ang sales sa inbox", "Nagtatanong ng “how much?” ang buyer, tapos aalis bago mo pa matapos i-type ang details."],
      ["Gulo ng screenshots", "Ang pag-check ng GCash receipts at pag-copy ng address sa delivery apps ang kumakain ng gabi mo."],
      ["Hindi mo pag-aari ang customers mo", "Kapag na-suspend ang Facebook page mo, kasama nang nawawala ang customer list mo."],
    ],
    featuresTitle: "Ano ang ginagawa ng Guma Kart",
    features: [
      ["Checkout link sa bawat order", "Presyo, variants, address at bayad sa isang link.", "live"],
      ["Naka-save ang customer list mo", "Naka-save ang bawat buyer sa customer record mo, para hindi mawala ang payday regulars sa scroll.", "coming"],
      ["Comment-to-checkout", "Kapag may nag-comment ng “MINE”, padalhan agad ng checkout link ang buyer.", "coming"],
      ["Bayad na naka-match ng GumaPay", "Bawat bayad, naka-match sa order nito sa pamamagitan ng licensed partners.", "coming"],
      ["One-tap rider booking kasama ang BayanGo", "I-book ang rider straight mula sa bayad nang order.", "coming"],
    ],
    steps: ["Ilagay ang mga produkto mo.", "I-share ang Guma Kart link mo sa bio, posts o live.", "Makatanggap ng notification sa bawat order, i-pack at ipadala."],
    note: "Ipapublish ang pricing kapag na-set na base sa pilot results.",
    closing: { title: "Handa ka na sa susunod na payday rush?", label: "Buksan ang Guma Kart, libre", href: "https://kart.guma.one" },
  },
  printair: {
    key: "printair",
    badge: "Bahagi ng GUMA OS · Packaging at print para sa maliliit na negosyo sa Pilipinas",
    headline: "Custom stickers, boxes at packaging — mabilis ang quote, delivered.",
    sub: "Tigilan na ang paghabol sa print shops sa Messenger. Ipinapakita ng PrintAir ang presyo, chine-check ang file mo at sinusundan ang job mo hanggang matapos ito.",
    cta: { label: "Kumuha ng quote", href: "https://printair.guma.one" },
    problemTitle: "Bakit parang full-time job pa rin ang pagpapaprint ng packaging?",
    problems: [
      ["Ilang araw na usapan", "Para lang makuha ang presyo ng 100 stickers."],
      ["Mahal na pagkakamali", "Malabong logo, maling bleed at kupas na kulay na sumisira sa unboxing."],
      ["Mataas ang minimum", "Bulk orders, at ikaw pa ang magbo-book ng pickup."],
    ],
    featuresTitle: "Ano ang ginagawa ng PrintAir",
    features: [
      ["Malinaw ang presyo", "Piliin ang produkto, size at finish at makita agad ang presyo.", "live"],
      ["File check bago i-print", "Chine-check ang resolution at bleed, may proof na ia-approve mo.", "coming"],
      ["Job tracking", "Sundan ang bawat job mula order hanggang sa tapos na print.", "coming"],
      ["Restock reminders mula sa GumaPulse", "Nakikita ng GumaPulse na paubos na ang boxes at labels mo, at ipipila ang PrintAir reorder para i-approve mo.", "coming"],
      ["Delivery ng BayanGo", "Hatid sa pinto mo ang mga tapos na print.", "coming"],
    ],
    extra: { title: "Patok sa maliliit na seller", items: ["Labels para sa jars, pouches at cups", "Mailer boxes", "Food-grade boxes at bags", "Thank-you cards na nagpapabalik ng buyers", "Thermal waybills at tarpaulins"] },
    steps: ["Piliin ang produkto at i-upload ang design mo.", "I-approve ang proof at magbayad sa licensed partners.", "Tanggapin ang mga print mo."],
    closing: { title: "I-upgrade ang packaging mo bago ang susunod na restock.", label: "Kumuha ng quote", href: "https://printair.guma.one" },
  },
  bayango: {
    key: "bayango",
    badge: "Bahagi ng GUMA OS · Local delivery para sa mga seller sa probinsya",
    headline: "Mag-book ng local rider nang hindi na nagre-retype ng address.",
    sub: "Nagbo-book ang BayanGo ng rider sa mga probinsyang pinakabihira ang serbisyo ng malalaking courier app, simula sa Central Luzon.",
    cta: { label: "Mag-book ng delivery", href: "https://bayango.vercel.app" },
    problemTitle: "Hindi dapat kainin ng shipping ang margin mo o i-freeze ang cash mo.",
    problems: [
      ["Mano-manong pag-copy ng address", "Mula chat papunta sa delivery apps, kaya mali ang drop-off at nasasayang ang rider fees."],
      ["Mas mahal ang provincial routes", "Mas mabagal at mas mahal sa Pampanga, Bulacan, Nueva Ecija at Tarlac kapag national couriers ang gamit."],
      ["Mabagal ang COD remittance", "Ang paghihintay ng 7 hanggang 14 na araw sa cash-on-delivery money mo ang humaharang sa restock budget."],
    ],
    featuresTitle: "Ano ang ginagawa ng BayanGo",
    features: [
      ["Local rider booking", "May tracking para sa buyer.", "live"],
      ["Updates sa buyer", "SMS o Messenger kapag na-assign na ang rider at papunta na.", "coming"],
      ["Mas mabilis na COD remittance", "Sa pamamagitan ng licensed partner; hindi hinahawakan ng GUMA ang pera ng customer.", "coming"],
      ["Multi-drop routes", "Ilang delivery na pinagsama sa isang biyahe.", "coming"],
      ["Booking mula sa Guma Kart order", "Address, pin at notes na automatic nang nakalagay.", "coming"],
    ],
    extra: { title: "Mga delivery mode", items: ["Same-day local delivery", "Provincial relay (coming)"] },
    steps: ["Ilagay ang pickup at drop-off.", "May local rider na mabo-book.", "Sinusundan ng buyer mo ang delivery hanggang pinto."],
    closing: { title: "Mas mabilis mag-ship at bumabalik ang customers.", label: "Mag-book ng delivery", href: "https://bayango.vercel.app" },
  },
  gumapay: {
    key: "gumapay",
    badge: "Bahagi ng GUMA OS · Bayad na naka-match sa orders, sa pamamagitan ng licensed partners",
    headline: "Tigilan na ang pag-check ng GCash screenshots.",
    sub: "Dinisenyo ang GumaPay para bigyan ang bawat order ng sariling QR Ph code at i-mark na paid kapag dumating ang pera. Bawat bayad, naka-match sa order nito, wala nang iko-cross-check. Sa licensed payment partners lang dumadaan ang pera; hindi hinahawakan ng GUMA ang pera ng customer.",
    cta: { label: "Sumali sa GumaPay waitlist", to: "/waitlist/gumapay" },
    problemTitle: "Tahimik na kumakain ng oras at pera ang manual payment tracking.",
    problems: [
      ["Mga edited na screenshot", "Nakakalusot kapag payday rush."],
      ["Pag-match ng transfers sa chats", "Inaabot ng ilang oras gabi-gabi."],
      ["Mano-manong track ng down payments", "Para sa custom at made-to-order na products."],
    ],
    featuresTitle: "Ano ang kayang gawin ng GumaPay",
    features: [
      ["QR Ph code sa bawat order", "Automatic na naka-mark na Paid ang order kapag dumating ang pera.", "mvp"],
      ["Down-payment at balance links", "Para sa print, cakes at made-to-order na products.", "mvp"],
      ["Isang daily view", "Cleared e-wallet payments at pending COD sa isang summary.", "coming"],
      ["Payout sa supplier at rider", "Sa payout product lang ng licensed partner mismo.", "coming"],
    ],
    steps: ["Sumali sa waitlist.", "I-connect ang payout account mo sa licensed partner.", "I-share ang QR Ph code sa bawat order at hayaang i-mark ng GumaPay na paid."],
    closing: { title: "Mabayaran nang walang screenshots.", label: "Sumali sa GumaPay waitlist", to: "/waitlist/gumapay" },
  },
  aistudio: {
    key: "aistudio",
    badge: "Bahagi ng GUMA OS · AI marketing studio",
    headline: "Isang product photo lang, isang linggong ads ang labas.",
    sub: "I-type kung ano ang gusto mong ibenta. Kaya ng GumaAds gawing short video ad at posts ito, mula sa sarili mong products, prices at photos. Ikaw ang mag-a-approve bago ito lumabas.",
    cta: { label: "Magtanong tungkol sa GumaAds", href: "mailto:info@sggwebs.com?subject=GumaAds" },
    problemTitle: "Nabibigo online ang magagandang produkto kapag masyadong mabagal ang content.",
    problems: [
      ["Masyadong mahal ang content", "Ang photographers at video editors ang kumakain ng ad budget."],
      ["Awkward sa Filipino ang foreign AI", "At hindi nito alam ang payday promos o ang “mine” culture."],
    ],
    featuresTitle: "Ano ang ginagawa ng GumaAds",
    features: [
      ["Short video ads mula sa isang prompt", "Gawa mula sa sarili mong products at prices.", "live"],
      ["Mas malinis na product photos", "Ayos na ang background at lighting.", "coming"],
      ["Payday campaign sa isang click", "Posts, scripts at broadcast copy bago ang ika-15 at ika-30.", "coming"],
      ["Taglish voiceovers", "Mga ad na tunog lokal.", "coming"],
      ["Direktang publish sa Facebook at TikTok", "Kailangan ng approval ng platform.", "coming"],
    ],
    steps: ["Pumili ng produkto o i-type ang gusto mong ibenta.", "Pumili ng video, photos o payday campaign.", "I-approve at i-post."],
    closing: { title: "Mukhang malaking brand kahit maliit ang budget.", label: "Magtanong tungkol sa GumaAds", href: "mailto:info@sggwebs.com?subject=GumaAds" },
  },
  gumachat: {
    key: "gumachat",
    badge: "Bahagi ng GUMA OS · Isang chat para sa buong negosyo",
    headline: "Sagutin ang bawat customer, kahit 1 AM.",
    sub: "Nagba-browse ang customers sa pagitan ng 9 PM at 1 AM; kapag walang sumagot, sa kabilang shop na sila bibili. Pinagsasama ng GumaChat ang customers, riders at suppliers sa isang inbox, at ang AI agent nito ang nagdodraft ng replies at follow-ups mula sa prices mo at sa history ng bawat customer. Ikaw ang mag-a-approve bago may maipadala.",
    cta: { label: "Magtanong tungkol sa GumaChat", href: "mailto:info@sggwebs.com?subject=GumaChat" },
    problemTitle: "Nawawala ang sales sa late replies.",
    problems: [
      ["Chats sa apat na app", "Customers, riders at suppliers, iba-iba ang lugar."],
      ["Walang sumasagot sa gabi", "At sa kabilang shop na tumutuloy ang buyer."],
      ["Lumalayo ang regulars", "Dahil walang may oras para ipaalala sa kanila."],
    ],
    featuresTitle: "Ano ang kayang gawin ng GumaChat",
    features: [
      ["Isang inbox", "Chats ng customer, rider at supplier sa isang lugar.", "mvp"],
      ["Drafted replies sa Taglish", "Mula sa catalogue at FAQs mo, para i-approve mo.", "mvp"],
      ["Follow-ups na nagpapabalik ng regulars", "“Back in stock,” payday promos at “we miss you,” para lang sa mga customer na nag-opt in.", "coming"],
      ["Nagbababa ng Guma Kart checkout link", "Kapag ready na ang buyer.", "coming"],
    ],
    steps: ["I-connect ang chats mo.", "Hayaang mag-draft ang agent ng replies at follow-ups.", "I-approve, ipadala at panoorin ang pagdating ng replies."],
    closing: { title: "Huwag hayaang maghintay ang buyer.", label: "Magtanong tungkol sa GumaChat", href: "mailto:info@sggwebs.com?subject=GumaChat" },
  },
};

/* The seller homepage (section 9 of the copy doc). */
export const SELLER_HOME = {
  headline: "Isang sistema na nagpapatakbo ng buong negosyo mo — mula chat hanggang doorstep.",
  sub: "Ituloy lang ang pagbebenta sa Messenger, Facebook at TikTok. Ginagawang order ng GUMA OS ang conversations, nima-match ang payments, kino-coordinate ang delivery, at inaayos ang lahat sa isang lugar — para makapag-focus ka sa pagbebenta sa halip na mag-juggle ng apps.",
  small: { text: "Gawa sa Pampanga · Para sa GCash, Maya at local delivery" },
  problems: [
    ["Missed chats = lost sales", "Masyadong matagal maghintay ang buyer, tapos sa kabilang shop na bibili. Nawawala ang sale habang natutulog ka."],
    ["Manual order tracking = mistakes at delays", "Nasa notebook, screenshots at memory lang ang orders. Laging may nakakalimutan."],
    ["Payment screenshots kahit saan", "Mano-manong chine-check ang bawat GCash receipt."],
    ["Nanganganib ang customer list", "Isang na-suspend na Facebook page, kasama nang nawawala ang buong customer list mo."],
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
    ["Customer chats", "Mano-manong tinatype, araw at gabi", "GumaChat ang nagdodraft · ikaw ang nag-a-approve", "mvp"],
    ["Orders at payments", "Forms + GCash screenshots", "Automatic na naka-match", "mvp"],
    ["Delivery", "Iba-ibang courier chats", "Naka-book at naka-track sa isang lugar", "live"],
    ["Customer list", "Nakatira sa Facebook page", "Sa iyo, habang buhay", "coming"],
  ],
  builtFor: [
    ["Ginawa kung saan nangyayari ang social selling", "Hindi namin ito dinisenyo sa boardroom sa Manila o Singapore. Ginawa namin ito kung saan talaga nangyayari ang social selling."],
    ["Phone-first at GCash-first", "Para sa totoong paraan ng pagtatrabaho ng Filipino sellers — phone-first, GCash-first at lokal."],
    ["Taglish at relationship-driven", "Lokal na wika, lokal na ugali at lokal na tiwala, hindi foreign playbook."],
  ],
};
