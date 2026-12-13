/* Photography for the guma.one home page. Pexels (free licence); swap ids freely. */
import { pexels } from "./apps";

export const PHOTOS = {
  hero: { src: pexels(36223298, 1800), alt: "Street market in Manila with shoppers under bright umbrellas", credit: "Mico Medel" },
  tindera: { src: pexels(23106805, 1000), alt: "Smiling vendor at a Manila fish market", credit: "ItsEhSanh" },
  cart: { src: pexels(37441565, 1000), alt: "Street vendor selling corn and fruit from a cart in Manila", credit: "Mico Medel" },
  rider: { src: "/photos/bayango-rider-1000.webp", alt: "BayanGo delivery rider passing a flower shop in Manila", credit: "Nico Andrei Sta. Ana (edited: BayanGo branding on the box)" },
  jeepney: { src: pexels(36006125, 1000), alt: "Jeepney carrying passengers through a Manila street", credit: "Kimymoto" },
  family: { src: pexels(7705880, 1000), alt: "Family on a video call with a loved one abroad", credit: "Shotpot" },
  women: { src: pexels(19524029, 1000), alt: "Three women embracing in Manila", credit: "Kimymoto" },
  farmer: { src: pexels(36033665, 1000), alt: "Farmer working a rice field", credit: "Darell Dave Rodriguez" },
};

/*
  Seller-page photography. Bright, human scenes that carry one point each, so the photos illustrate
  the section instead of decorating it. Pexels (free licence); credits kept for provenance.
*/
export const SELLER_PHOTOS = {
  heroChat: { src: pexels(3932728, 480), alt: "A shop owner checking her phone between customers", credit: "Andrea Piacquadio" },
  market: { src: pexels(37441565, 1400), alt: "Fruit vendor at a colorful outdoor market in Manila", credit: "Mico Medel" },
  packing: { src: pexels(7674983, 1000), alt: "Two people packing orders into cardboard boxes", credit: "Pavel Danilyuk" },
  payment: { src: pexels(12935064, 1000), alt: "A customer scanning a QR code to pay with a phone", credit: "iMin Technology" },
  rider: { src: pexels(33470146, 1000), alt: "Delivery rider carrying boxes on a motorcycle", credit: "Kushie In Vietnam" },
  print: { src: pexels(10418015, 1000), alt: "A wrapped order in a kraft box tied with twine", credit: "MADEINEGYPT.CA" },
  counter: { src: pexels(37594411, 800), alt: "Customers paying at a shop counter touchscreen", credit: "SpotOn POS" },
  ads: { src: pexels(9413665, 800), alt: "Small-business owner setting up a phone and ring light", credit: "Sasha Kim" },
  fulfilment: { src: pexels(7857553, 1000), alt: "Online seller packing orders beside a laptop", credit: "Kampus Production" },
  phoneFirst: { src: pexels(35764287, 800), alt: "A young woman checking her phone", credit: "Sommart Sopon" },
  taglish: { src: pexels(37681094, 800), alt: "A young woman smiling at a reply on her phone", credit: "Gatsby Yang" },
  stock: { src: pexels(36730435, 800), alt: "Shop staff checking stock on a tablet", credit: "Vitaly Gariev" },
  closing: { src: pexels(37195380, 1400), alt: "Young vendor at a street food stall in the Philippines", credit: "Dana Ladic" },
};
