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
    title: "Ang negosyo mo, mahanap online.",
    sub: "Gumagawa ang GumaWeb ng website para sa negosyo mo bago mo pa hingin, at libre mo itong ma-claim. Sumali sa waitlist para makuha ang sa iyo sa first wave.",
    before: [
      "Naghahanap ang customers, wala silang makita, at sa katabing shop sila bibili.",
      "Facebook page lang ang tanging address ng negosyo.",
      "Ang bayad sa web designer, mas malaki pa sa isang magandang buwang kita.",
    ],
    after: [
      "Site na ginawa para sa iyo, kasama ang oras ng operasyon, mapa, litrato at products mo.",
      "Ma-claim at ma-publish mula sa phone mo sa loob ng ilang minuto.",
      "Upgrade lang kapag gusto mo: sariling domain, bookings, isang store.",
    ],
    features: [
      ["Ginawa bago mo pa hingin", "Naghahanda ang GumaWeb ng first draft mula sa public business details mo, kaya tapos na ang mahirap na bahagi pagdating mo."],
      ["Sa iyo, libre", "I-check, ayusin ang mali at i-publish. Walang bayad ang pag-claim."],
      ["Ready nang magbenta kapag ready ka na", "Ang site ding iyon ang magbubukas ng Guma Kart store, para ang mga nakahanap sa iyo ay puwedeng mag-order."],
    ],
    connects: ["gumakart", "aistudio", "gumapulse"],
    cost: "Libre ang pag-claim at pag-publish ng GumaWeb site mo. Sa paid plans, may dagdag tulad ng sariling domain at bookings; ilalathala ang presyo bago pa may hingan ng bayad.",
    investor: "Ang GumaWeb ang paraan ng GUMA OS para makapasok ang mga merchant nang walang gastos. Bawat na-claim na site ay negosyong puwedeng magdagdag ng Guma Kart, GumaPay at iba pa nang hindi na kailangang hanapin at kausapin muli.",
  },
  gumapay: {
    key: "gumapay",
    title: "Tigilan ang pag-check ng screenshots.",
    sub: "Itinatugma ng GumaPay ang bawat bayad sa order nito, sa pamamagitan ng licensed payment partners, para alam mo kung sino ang nagbayad nang hindi na nag-i-scroll pabalik sa chat.",
    before: [
      "Isa-isang check ng GCash screenshots, minsan doble pa.",
      "Mano-manong pagtutugma ng bank transfer sa orders, madaling gabi pa.",
      "Notebook ang tracking ng cash on delivery, at hindi talaga nagtutugma.",
    ],
    after: [
      "Bawat bayad, konektado sa order na binabayaran nito.",
      "GCash, Maya, QR Ph, bank transfer at cash on delivery sa isang record.",
      "Sa licensed partners lang dumadaan ang pera. Hindi kailanman humahawak ang GUMA ng pondo mo.",
    ],
    features: [
      ["Isang record ng bayad", "Lahat ng paraan ng pagbabayad ng customer mo, nasa isang listahan, nakatugma sa order na kinabibilangan."],
      ["Orders na kusang na-mark na bayad", "Kapag kumpirmado na ang bayad, tuloy agad ang Guma Kart order sa packing at delivery."],
      ["Licensed partners lang", "Sa licensed payment providers dumadaan ang payments at payouts. Hindi humahawak ang GUMA ng pera ng customer."],
    ],
    connects: ["gumakart", "printair", "gumapulse"],
    cost: "Susunod ang presyo sa sariling fees ng payment partners at ilalathala bago ang launch. Walang bayad ang pagsali sa waitlist.",
    investor: "Sa bayad nadedesisyon ang araw ng maliit na negosyo. Ginagawang matched payment record ng GumaPay ang bawat Guma Kart at PrintAir order. Data na pinagpapatakbo ng natitirang bahagi ng GUMA OS.",
  },
  aistudio: {
    key: "aistudio",
    title: "Isang prompt. Isang video ad.",
    sub: "I-type ang gusto mong ibenta. Binuo ang GumaAds para gawing short video ad at isang linggong posts ang isang linyang iyon, mula sa sarili mong products, prices at photos.",
    before: [
      "Ang video ad, may bayad sa videographer at editor.",
      "Kapag may oras lang naipopost, at bihira iyon.",
      "Planado ang payday at holiday promos, pero nakakaligtaan.",
    ],
    after: [
      "Video ad na ready nang i-post, mula sa isang pangungusap.",
      "Isang linggong posts at captions kasama nito.",
      "Walang napupublish nang wala ang OK mo.",
    ],
    features: [
      ["Isang prompt, buong campaign", "Sapat na ang “20% off milk tea this payday weekend”. Binuo ang studio para magsulat ng script, mag-cut ng video, maglagay ng captions at i-size ito para sa Facebook, TikTok at Instagram."],
      ["Galing sa sarili mong tindahan", "Ginagamit ang products, prices at photos na nasa Guma Kart at GumaWeb na, kaya ang ipinapakita ng ad ay talagang binebenta mo."],
      ["Wika mo, approval mo", "English, Filipino o Taglish. Bawat ad at post ay naghihintay ng OK mo bago lumabas."],
    ],
    connects: ["gumakart", "gumaweb", "printair"],
    cost: "Base sa paggamit ang presyo ng GumaAds, kaya maliit lang ang bayad ng maliit na shop. Ilalathala ang presyo bago ang launch.",
    investor: "Bumenta ang short video sa Facebook at TikTok, at ito ang format na pinakamahirap gawin ng maliliit na negosyo. Ginagawang video ad ng GumaAds ang isang prompt, at ito ang shared AI na idinisenyong tawagan ng bawat GUMA app.",
  },
  gumapulse: {
    key: "gumapulse",
    title: "Huwag maubusan sa pinaka-abalang araw.",
    sub: "Kinokonekta ng GumaPulse ang supply at demand: binabasa ang binebenta at ang nasa stock, nakikita ang mauubos bago pa maubos, at inihahanda ang reorder sa supplier mo para i-approve mo.",
    before: [
      "Katapusan ng buwan na pinagsasama-sama ang benta, kung naaalala.",
      "Nauubos ang stock bago pa may makapansin.",
      "Walang alam kung sinong customers ang bumabalik.",
    ],
    after: [
      "Benta at bayad ngayong araw, kita agad.",
      "Babala bago maubos ang best seller mo.",
      "Ang mga suki mo, may pangalan.",
    ],
    features: [
      ["Demand, live ang basa", "Pinagsasama ang orders mula sa Guma Kart at benta sa counter ng Veyron POS habang nangyayari."],
      ["Supply, nakahanda na", "Maagang nakikita ang mababang stock at may draft na reorder sa supplier mo o sa PrintAir, ready para i-approve."],
      ["Lumalaki, gumagaling", "Bawat GUMA tool na idinadagdag mo, mas marami ang binabasa ng GumaPulse, kaya pumipino ang forecast sa paglipas ng panahon."],
    ],
    connects: ["gumakart", "printair", "kuyaeddie"],
    cost: "Plano ang GumaPulse bilang bahagi ng paid GUMA plans. Ilalathala ang presyo bago ang launch.",
    investor: "Kinokonekta ng GumaPulse ang merchant sa suppliers nito. Kapag GUMA data na ang basehan ng restocking, nasa platform na ang buong supply chain sa paligid ng tindahan, at mahirap na itong iwan.",
  },
};

export const WAITLIST_KEYS = Object.keys(WAITLIST);

export const BUSINESS_TYPES = [
  "Sari-sari o retail store",
  "Online seller",
  "Pagkain o eatery",
  "Print o design shop",
  "Mga serbisyo",
  "Iba pa"
];

export const ROLES = ["I run a business", "I want to invest", "I want to partner"];
