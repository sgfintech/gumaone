import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { COMPANY } from "@/tl/lib/company";

/*
  Ecosystem, trust and investor gateway.

  Merchants get the suite and the start button; the supply-side network (riders, runners,
  print shops, affiliates) has its own column; investors and press sit in Company; the
  long-term ventures are kept clearly separate at the end.
*/

const START_URL = "https://kart.guma.one";

const SUITE = [
  ["GumaKart", "/sellers/gumakart"],
  ["GumaPay", "/sellers/gumapay"],
  ["PrintAir", "/sellers/printair"],
  ["BayanGo", "/sellers/bayango"],
  ["GumaAds", "/sellers/aistudio"],
  ["GumaPulse", "/apps/gumapulse"],
];

const PARTNER = [
  ["Mag-ride kasama ang BayanGo", "/partners#riders"],
  ["Maging Kuya Eddie", "/partners#kuya-eddie"],
  ["PrintAir Partners", "/partners#print"],
  ["Affiliate Program", "/partners#affiliate"],
];

const COMPANY_LINKS = [
  ["Tungkol sa Guma One", "/about"],
  ["Mga Hub sa Pampanga at Luzon", "/about"],
  ["Help Center at Mga Guide", "/ecosystem"],
  ["Mga Investor at Press", "/investors"],
  ["Makipag-ugnayan", `mailto:${COMPANY.generalEmail}`],
];

const VENTURES = [
  ["FARMMER", "/apps/farmmer"],
  ["Seafoods GO", "/apps/seafoodsgo"],
  ["REKTA", "/apps/rekta"],
  ["REKTAFuel", "/apps/rektafuel"],
  ["SOLARekta", "/apps/solarekta"],
  ["Roadmap at Waitlist", "/apps#upcoming"],
];

function FooterLink({ href, children }) {
  const external = href.startsWith("http") || href.startsWith("mailto:");
  const className = "text-white/65 transition-colors hover:text-white";
  if (external) {
    return (
      <a
        href={href}
        className={className}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
      >
        {children}
      </a>
    );
  }
  return <Link to={href} className={className}>{children}</Link>;
}

function Column({ title, links }) {
  return (
    <nav aria-label={title}>
      <h2 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#A7F3D0]">{title}</h2>
      <ul className="mt-4 space-y-2.5 text-[14px] leading-snug">
        {links.map(([label, href]) => (
          <li key={label}><FooterLink href={href}>{label}</FooterLink></li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0D243D] font-figtree text-white">
      <div className="max-w-7xl mx-auto px-6 py-14 md:py-20">
        <div className="grid gap-8 border-b border-white/10 pb-10 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <Link to="/" className="inline-flex items-center gap-x-3 gap-y-2">
              <img src="/logos/guma-os-mark-dark.svg" alt="" className="size-9 shrink-0" />
              <img src="/logos/guma-os-wordmark.png" alt="GUMA OS" className="h-10 w-auto sm:h-12" />
              <span className="whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.16em] text-white/60">by Guma One</span>
              <span className="sr-only">home</span>
            </Link>
            <p className="mt-5 max-w-[52ch] text-haze">
              Gawa ng Guma One ang GUMA OS at GumaKart: unified commerce infrastructure para sa Filipino at Southeast Asian MSMEs.
            </p>
          </div>
          <a
            href={START_URL}
            target="_blank"
            rel="noopener"
            className="group inline-flex w-fit items-center gap-2 rounded-full bg-sun px-6 py-3.5 font-semibold text-night transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-white active:scale-[0.97]"
          >
            Simulan nang Libre Ngayon
            <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 lg:grid-cols-4 lg:gap-10">
          <Column title="GUMA OS Suite" links={SUITE} />
          <Column title="Makipag-partner sa Amin" links={PARTNER} />
          <Column title="Kumpanya" links={COMPANY_LINKS} />
          <Column title="Guma One Ventures" links={VENTURES} />
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 pt-6 text-[12px] text-white/50 md:flex-row md:items-center md:justify-between">
          <p>© {year} SGG IT Services (DBA Guma One) · Porac, Pampanga, Philippines</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link to="/privacy-policy" className="transition-colors hover:text-white">Privacy Policy</Link>
            <Link to="/terms-of-service" className="transition-colors hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
