/*
  Per-page share previews (Vercel Routing Middleware).
  Facebook, LinkedIn and X do not run JavaScript, so they only see the tags in the HTML the server sends.
  For the pages listed below, this rewrites the title, description, canonical link and Open Graph / X tags
  in index.html before it is sent. Every other address gets index.html unchanged.
  Copy rules: register names, the brand rule (Guma One builds GUMA OS), no unbacked claims.
*/

export const config = { matcher: ["/about", "/investors", "/ecosystem", "/apps"] };

const PAGES = {
  "/about": {
    title: "About Guma One | Gateway to Unified Marketplace Automation",
    shareTitle: "About Guma One: Gateway to Unified Marketplace Automation",
    description: "Guma One builds GUMA OS, a Gateway to Unified Marketplace Automation for selling, payments, print and delivery. Built in Pampanga for Philippine MSMEs.",
  },
  "/investors": {
    title: "Investors | GUMA OS by Guma One",
    shareTitle: "The investor case for GUMA OS",
    description: "One system that runs a Philippine small business, a core loop proven first, and an honest view of what is built and what the seed round builds.",
  },
  "/ecosystem": {
    title: "How GUMA OS works | Guma One",
    shareTitle: "How GUMA OS works",
    description: "How GUMA OS connects selling, payments, delivery, restocking, marketing and follow-ups into one automated system, with the owner in charge.",
  },
  "/apps": {
    title: "The tools of GUMA OS | Guma One",
    shareTitle: "The tools of GUMA OS",
    description: "Guma Kart, GumaPay and BayanGo form the core loop; PrintAir, GumaPulse, GumaAds, GumaChat and Veyron POS are add-ons. Each tool shows its real stage.",
  },
};

const escapeAttr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/* Replace the content of <meta {attr}="{key}" content="..."> with `value`. */
function setMeta(html, attr, key, value) {
  const re = new RegExp(`(<meta\\s+${attr}="${key}"\\s+content=")[^"]*(")`);
  return html.replace(re, `$1${escapeAttr(value)}$2`);
}

export default async function middleware(request) {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, "") || "/";
  const page = PAGES[path];
  if (!page) return undefined; // not one of ours: carry on to the static site

  const res = await fetch(new URL("/index.html", url.origin), { headers: { accept: "text/html" } });
  if (!res.ok) return undefined;
  let html = await res.text();

  const canonical = `https://www.guma.one${path}`;
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeAttr(page.title)}</title>`);
  html = html.replace(/(<link\s+rel="canonical"\s+href=")[^"]*(")/, `$1${canonical}$2`);
  html = setMeta(html, "name", "description", page.description);
  html = setMeta(html, "property", "og:title", page.shareTitle);
  html = setMeta(html, "property", "og:description", page.description);
  html = setMeta(html, "property", "og:url", canonical);
  html = setMeta(html, "property", "og:image:alt", page.shareTitle);
  html = setMeta(html, "name", "twitter:title", page.shareTitle);
  html = setMeta(html, "name", "twitter:description", page.description);

  return new Response(html, {
    status: 200,
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=0, must-revalidate" },
  });
}
