import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { useAuth } from "@/tl/lib/AuthContext";
import { useLanguage } from "@/lib/LanguageContext";
import { signupUrl } from "@/lib/signup";

/*
  Merchant-first navigation.

  Four links and two actions, no investor or holding-company links in the header.
  Solutions opens a four-column mega-menu organized by the job to be done. On phones the
  bar keeps only the GUMA OS mark, Simulan nang Libre and the menu; Log In and the full suite live
  inside the menu.
*/

const START_URL = signupUrl({ source: "navbar" });

const MAIN_LINKS = [
  { label: "Paano Gumagana", to: "/ecosystem" },
  { label: "Mga Tool", to: "/#loop" },
  { label: "Mga Investor", to: "/investors" },
];

const SOLUTIONS = [
  {
    title: "Magbenta Online",
    items: [
      { name: "GumaChat", description: "AI ang nagdodraft ng replies at follow-ups sa Taglish", to: "/sellers/gumachat", icon: "/logos/icon-gumachat.svg" },
      { name: "GumaKart", description: "Social storefront + pagpasok ng order", to: "/sellers/gumakart", icon: "/logos/icon-gumakart.png" },
    ],
  },
  {
    title: "Tumanggap ng Bayad",
    items: [
      { name: "GumaPay", description: "Automatic na pag-match ng bayad", to: "/sellers/gumapay", icon: "/logos/icon-gumapay.svg" },
    ],
  },
  {
    title: "Print at Deliver",
    items: [
      { name: "PrintAir", description: "On-demand na packaging at printing", to: "/sellers/printair", icon: "/logos/icon-printair.png" },
      { name: "BayanGo", description: "Same-day na local rider dispatch", to: "/sellers/bayango", icon: "/logos/icon-bayango.png" },
    ],
  },
  {
    title: "Lumago at Mag-manage",
    items: [
      { name: "GumaAds", description: "AI video ads at posts mula sa isang prompt", to: "/sellers/aistudio", icon: "/logos/icon-gumaads.svg" },
      { name: "GumaPulse", description: "Pag-match ng supply at demand", to: "/apps/gumapulse", icon: "/logos/icon-gumapulse.svg" },
    ],
  },
];

function GumaOsLogo() {
  return (
    <Link to="/" aria-label="GUMA OS home" className="flex min-w-0 shrink-0 items-center gap-2">
      <img src="/logos/guma-os-mark.svg" alt="" className="size-8 shrink-0 sm:size-9" />
      <img src="/logos/guma-os-wordmark-light.svg" alt="GUMA OS" className="h-4 w-auto shrink-0 sm:h-6" />
    </Link>
  );
}

function SolutionsBadge({ icon }) {
  return (
    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-tone ring-1 ring-tone-3">
      <img src={icon} alt="" className="size-6 object-contain" loading="lazy" />
    </span>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [mobileSolutions, setMobileSolutions] = useState(false);
  const headerRef = useRef(null);
  const location = useLocation();
  const { navigateToLogin } = useAuth();
  const { setLang } = useLanguage();

  useEffect(() => {
    document.documentElement.classList.remove("dark");
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setSolutionsOpen(false);
    setMobileSolutions(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!solutionsOpen && !open) return undefined;
    const onPointerDown = (event) => {
      if (!headerRef.current?.contains(event.target)) {
        setSolutionsOpen(false);
        setOpen(false);
      }
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setSolutionsOpen(false);
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [solutionsOpen, open]);

  /* A full-viewport mobile menu should not let the page scroll behind it. */
  useEffect(() => {
    if (!open) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = (event) => {
      if (event.matches) setOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  const login = () => {
    setOpen(false);
    setSolutionsOpen(false);
    navigateToLogin();
  };

  const active = (to) => location.pathname === to;

  return (
    <header
      ref={headerRef}
      data-testid="navbar"
      onMouseLeave={() => setSolutionsOpen(false)}
      className={`fixed inset-x-0 top-0 z-50 border-b border-tone-3/70 bg-white transition-shadow duration-300 ${
        scrolled ? "shadow-[0_1px_0_rgba(16,24,40,0.05),0_10px_30px_-18px_rgba(15,47,81,0.32)]" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-3">
        <GumaOsLogo />

        <nav aria-label="Main" className="hidden lg:flex items-center gap-0.5">
          <div onMouseEnter={() => setSolutionsOpen(true)}>
            <button
              type="button"
              onClick={() => setSolutionsOpen((value) => !value)}
              aria-expanded={solutionsOpen}
              aria-controls="solutions-menu"
              aria-haspopup="true"
              className="inline-flex items-center gap-1 rounded-full px-3 py-2 text-[14.5px] font-semibold text-night/80 transition-colors hover:bg-tone hover:text-night"
            >
              Mga Solusyon
              <ChevronDown size={14} className={`transition-transform duration-200 ${solutionsOpen ? "rotate-180" : ""}`} aria-hidden="true" />
            </button>
          </div>

          {MAIN_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onMouseEnter={() => setSolutionsOpen(false)}
              aria-current={active(item.to) ? "page" : undefined}
              className={`rounded-full px-3 py-2 text-[14.5px] font-semibold whitespace-nowrap transition-colors hover:bg-tone ${
                active(item.to) ? "text-sunink" : "text-night/80 hover:text-night"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLang("en")}
            className="rounded-full px-3 py-2 text-[13px] font-bold text-night/60 transition-colors hover:bg-tone hover:text-night"
            aria-label="Switch to English"
          >
            English
          </button>
          <button
            type="button"
            onClick={login}
            className="rounded-full px-3.5 py-2 text-[14px] font-semibold text-night/75 transition-colors hover:bg-tone hover:text-night"
          >
            Log In
          </button>
          <a
            href={START_URL}
            className="group inline-flex items-center gap-1.5 rounded-full bg-sunink px-5 py-2.5 text-[14px] font-semibold text-white transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-night active:scale-[0.97]"
          >
            Simulan nang Libre
            <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={START_URL}
            className="inline-flex items-center gap-1 rounded-full bg-sunink px-3.5 py-2 text-[12.5px] font-semibold text-white transition-colors hover:bg-night"
          >
            Simulan Libre
            <ArrowRight size={14} aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="grid size-10 place-items-center rounded-full bg-tone text-night transition-transform duration-150 active:scale-[0.94]"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Desktop mega-menu */}
      <AnimatePresence>
        {solutionsOpen && (
          <motion.div
            key="solutions"
            id="solutions-menu"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            className="absolute inset-x-0 top-full z-40 hidden border-t border-tone-3 bg-white shadow-[0_24px_60px_-28px_rgba(15,47,81,0.35)] lg:block"
          >
            <nav aria-label="Solutions" className="max-w-7xl mx-auto px-6 py-8">
              <div className="grid grid-cols-4 gap-8">
                {SOLUTIONS.map((column) => (
                  <div key={column.title}>
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-sunink">{column.title}</p>
                    <ul className="mt-4 space-y-3">
                      {column.items.map((item) => (
                        <li key={item.name}>
                          <Link
                            to={item.to}
                            onClick={() => setSolutionsOpen(false)}
                            className="group -m-2 flex gap-3 rounded-xl p-2 transition-colors hover:bg-tone"
                          >
                            <SolutionsBadge icon={item.icon} />
                            <span className="min-w-0">
                              <span className="block text-[14px] font-semibold leading-tight text-night transition-colors group-hover:text-sunink">
                                {item.name}
                              </span>
                              <span className="mt-1 block text-[12.5px] leading-snug text-slate2">{item.description}</span>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-tone-3 pt-5">
                <p className="t-small text-slate2">Isang sistema para sa bawat gawain sa shop.</p>
                <Link
                  to="/apps"
                  onClick={() => setSolutionsOpen(false)}
                  className="group inline-flex items-center gap-1.5 text-[14px] font-semibold text-sunink transition-colors hover:text-night"
                >
                  Tingnan lahat ng tools
                  <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile"
            id="mobile-menu"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            className="fixed inset-x-0 bottom-0 top-20 z-40 overflow-y-auto overscroll-contain border-t border-tone-3 bg-white shadow-2xl lg:hidden"
          >
            <nav aria-label="Mobile" className="flex min-h-full flex-col px-6 py-4">
              <button
                type="button"
                onClick={() => setMobileSolutions((value) => !value)}
                aria-expanded={mobileSolutions}
                className="flex w-full items-center justify-between py-3 text-left text-[17px] font-semibold text-night"
              >
                Mga Solusyon
                <ChevronDown size={18} className={`transition-transform duration-200 ${mobileSolutions ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>

              {mobileSolutions && (
                <div className="mb-4 space-y-5 rounded-2xl bg-tone p-4">
                  {SOLUTIONS.map((column) => (
                    <div key={column.title}>
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-sunink">{column.title}</p>
                      <ul className="mt-2 space-y-1">
                        {column.items.map((item) => (
                          <li key={item.name}>
                            <Link
                              to={item.to}
                              onClick={() => setOpen(false)}
                              className="flex items-center gap-3 rounded-xl px-2 py-2 hover:bg-white"
                            >
                              <img src={item.icon} alt="" className="size-6 shrink-0 object-contain" loading="lazy" />
                              <span className="min-w-0">
                                <span className="block text-[14px] font-semibold text-night">{item.name}</span>
                                <span className="block text-[12px] leading-snug text-slate2">{item.description}</span>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              <div className="border-t border-tone-3">
                {MAIN_LINKS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className="block border-b border-tone-3/70 py-3 text-[17px] font-semibold text-night last:border-0"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => { setLang("en"); setOpen(false); }}
                  className="rounded-full px-3 py-2 text-[15px] font-bold text-night/60"
                  aria-label="Switch to English"
                >
                  English
                </button>
                <button type="button" onClick={login} className="rounded-full px-3 py-2 text-[15px] font-semibold text-night">
                  Log In
                </button>
                <a
                  href={START_URL}
                  className="inline-flex items-center gap-1.5 rounded-full bg-sunink px-5 py-2.5 text-[14px] font-semibold text-white"
                >
                  Simulan nang Libre
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
              </div>

              <div className="mt-auto border-t border-tone-3 pt-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate2">GUMA OS by Guma One</p>
                <p className="mt-1 text-[12px] leading-snug text-slate2">Gawa sa Pampanga para sa Philippine MSMEs.</p>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
