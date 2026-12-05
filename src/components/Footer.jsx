import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUp, ArrowUpRight } from "lucide-react";
import SeaMap from "@/components/home/SeaMap";
import wordmarkSrc from "@/assets/gumaone-wordmark-light.webp";
import { APPS, STATUS } from "@/lib/apps";

/* The name in the logo's own lettering, edge to edge. It wipes in once, left to right. */
function Wordmark() {
  const reduce = useReducedMotion();
  return (
    <motion.img
      src={wordmarkSrc}
      alt="Guma One"
      width={1287}
      height={156}
      className="block w-full h-auto select-none"
      draggable={false}
      initial={reduce ? false : { y: 24 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}

export default function Footer() {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");

  // Section links work from every page: hop home first, then scroll.
  const goTo = (hash) => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" }), 150);
    } else {
      document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
    }
  };
  useEffect(() => setEmail(""), [location.pathname]);

  const subscribe = (e) => {
    e.preventDefault();
    const body = `Please add me to Guma One updates.\n\n${email}`;
    window.location.href = `mailto:info@sggwebs.com?subject=${encodeURIComponent("Guma One updates: subscribe")}&body=${encodeURIComponent(body)}`;
  };

  const head = "text-[13px] font-bold uppercase tracking-[0.08em] text-[#D9F0B8]";
  const link = "text-white hover:text-[#D9F0B8] transition-colors";

  return (
    <footer className="font-figtree">
      {/* 1. The region as a field of small businesses, with the last invitation over it */}
      <div className="relative overflow-hidden bg-night text-white">
        <div className="absolute inset-0 lg:left-[30%] opacity-90 lg:opacity-100">
          <SeaMap />
        </div>
        <div className="absolute inset-0 bg-night/45 lg:bg-transparent lg:bg-gradient-to-r lg:from-night lg:via-night/40 lg:to-transparent pointer-events-none" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-32 lg:min-h-[620px] flex flex-col justify-center gap-10">
          <div>
            <p className="font-spartan font-bold tracking-[-0.03em] leading-[0.95] text-[clamp(2.5rem,1.4rem+3.6vw,4.5rem)] max-w-[14ch]">
              Join the loop.
            </p>
            <p className="mt-5 text-haze max-w-[42ch]">
              Merchants start free. Investors can see the full case. Either way, it starts with one conversation.
            </p>
            <p className="mt-6 t-small text-haze/90 max-w-[40ch] flex items-center gap-2">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-sun-2 shrink-0" aria-hidden="true" />
              Every dot is a small business. About 71 million of them across our six target markets.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button onClick={() => goTo("#apps")} className="group inline-flex items-center gap-2 rounded-full bg-sun text-night px-6 py-3.5 font-semibold transition-[transform,background-color] duration-200 hover:bg-white hover:-translate-y-0.5">
              Start free <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" />
            </button>
            <Link to="/investors" className="inline-flex items-center gap-2 rounded-full ring-1 ring-white/30 px-6 py-3.5 font-semibold transition-[transform,background-color] duration-200 hover:bg-white/10 hover:-translate-y-0.5">
              For investors
            </Link>
          </div>
        </div>
      </div>

      {/* 2. The brand block: name edge to edge, then the links */}
      <div className="bg-sunink text-white">
        <div className="max-w-7xl mx-auto px-6 pt-20 md:pt-28 pb-10">
          <Wordmark />

          <div className="mt-20 md:mt-28 grid grid-cols-2 md:grid-cols-12 gap-x-8 gap-y-12">
            <div className="col-span-2 md:col-span-4">
              <h4 className={head}>Apps</h4>
              <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2.5">
                {APPS.map((a) => (
                  <li key={a.key}>
                    {a.url ? (
                      <a href={a.url} target="_blank" rel="noopener" className={`inline-flex items-center gap-1 font-semibold ${link}`}>
                        {a.name} <ArrowUpRight size={14} />
                      </a>
                    ) : (
                      <Link to={`/apps/${a.key}`} className="text-white/75 hover:text-white transition-colors" title={STATUS[a.status].label}>
                        {a.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2">
              <h4 className={head}>Guma One</h4>
              <ul className="mt-5 space-y-2.5">
                {[["The engine", "#engine"], ["Who it’s for", "#para-kanino"], ["Apps", "#apps"], ["Contact", "#contact"]].map(([l, h]) => (
                  <li key={l}><button onClick={() => goTo(h)} className={link}>{l}</button></li>
                ))}
                <li><Link to="/investors" className={link}>Investors</Link></li>
              </ul>
            </div>

            <div className="md:col-span-2 min-w-0">
              <h4 className={head}>Contact</h4>
              <ul className="mt-5 space-y-2.5">
                <li><a href="mailto:info@sggwebs.com" className={`${link} whitespace-nowrap text-[15px] sm:text-base`}>info@sggwebs.com</a></li>
                <li><a href="tel:+639766594357" className={link}>+63 976 659 4357</a></li>
                <li className="text-white/75">Porac, Pampanga, Philippines</li>
              </ul>
            </div>

            <div className="col-span-2 md:col-span-4">
              <h4 className={head}>Get updates</h4>
              <p className="mt-5 text-white/80 max-w-[36ch]">New apps, launches and investor news. A few emails a year.</p>
              <form onSubmit={subscribe} className="mt-5 flex ring-1 ring-white/40 rounded-full overflow-hidden focus-within:ring-2 focus-within:ring-white">
                <label htmlFor="footer-email" className="sr-only">Email address</label>
                <input
                  id="footer-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  className="min-w-0 flex-1 bg-transparent px-5 py-3.5 text-white placeholder:text-white/60 focus:outline-none"
                />
                <button type="submit" className="shrink-0 bg-white text-sunink px-5 font-semibold transition-colors hover:bg-[#D9F0B8]">
                  Subscribe
                </button>
              </form>
              <p className="mt-2.5 t-small text-white/70">Opens your mail app with the request ready to send.</p>
            </div>
          </div>

          <div className="mt-20 pt-8 border-t border-white/20 flex flex-col md:flex-row md:items-center justify-between gap-6 t-small text-white/80">
            <p>© {new Date().getFullYear()} SGG IT Services · Guma One · DTI Business Name Reg. No. 4217383</p>
            <div className="flex flex-wrap items-center gap-6">
              <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy</Link>
              <Link to="/terms-of-service" className="hover:text-white transition-colors">Terms</Link>
              <Link to="/refund-policy" className="hover:text-white transition-colors">Refunds</Link>
              <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="inline-flex items-center gap-2 rounded-full bg-white text-sunink px-5 py-2.5 font-semibold transition-transform duration-200 hover:-translate-y-0.5">
                Back to top <ArrowUp size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
