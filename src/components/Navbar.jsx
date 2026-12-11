import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Logo from "@/components/Logo";

const NAV = [
  { label: "Ecosystem", to: "/ecosystem" },
  { label: "Tools", to: "/apps" },
  { label: "Investors", to: "/investors" },
  { label: "About", to: "/about" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    document.documentElement.classList.remove("dark");
  }, []);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setOpen(false), [location.pathname]);

  const go = (item) => {
    setOpen(false);
    if (item.to) return navigate(item.to);
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => document.querySelector(item.href)?.scrollIntoView({ behavior: "smooth" }), 150);
    } else {
      document.querySelector(item.href)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  // One plain night bar on every page: wordmark, a few links, one action.
  const onDark = false;
  const link = "text-night hover:text-sunink";

  return (
    <header className={`fixed top-0 inset-x-0 z-50 bg-white transition-shadow duration-300 ${scrolled ? "shadow-[0_1px_0_rgba(16,24,40,0.06),0_8px_24px_-12px_rgba(16,24,40,0.18)]" : ""}`}>
      {/* Product line, on every page: what GUMA OS is, in one glance. Guma One is the company that builds it. */}
      <div className="bg-night text-white">
        <p className="max-w-7xl mx-auto px-4 h-10 flex items-center justify-center gap-x-2 text-[13px] sm:text-[15px] leading-none whitespace-nowrap overflow-hidden">
          <span className="font-spartan font-bold tracking-[0.01em]">GUMA OS:</span>
          <span className="font-semibold text-white">All-in-one.</span>
          <span className="font-semibold text-sun-2">AI-powered.</span>
          <span className="font-semibold text-[#7FD0F2]">Human-led.</span>
          <span className="hidden md:inline text-haze">Business optimization system.</span>
        </p>
      </div>
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-6">
        <Logo light={onDark} />
        <nav className="hidden lg:flex items-center gap-1">
          {NAV.map((item) => (
            <button key={item.label} onClick={() => go(item)} className={`px-3 py-2 text-[15px] font-semibold transition-colors whitespace-nowrap ${link}`}>
              {item.label}
            </button>
          ))}
        </nav>
        <div className="hidden lg:flex items-center gap-2">
          <a href="https://kart.guma.one" target="_blank" rel="noopener" className="px-5 py-2.5 rounded-full text-[15px] font-semibold transition-[transform,background-color] duration-200 whitespace-nowrap bg-sunink text-white hover:bg-night hover:-translate-y-0.5 active:scale-[0.97]">
            Start with Guma Kart<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
        <button onClick={() => setOpen((v) => !v)} className="lg:hidden inline-flex items-center rounded-full bg-tone px-3 py-2 text-night transition-transform duration-150 active:scale-[0.94]" aria-label="Menu" aria-expanded={open}>
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto", transition: { duration: 0.26, ease: [0.23, 1, 0.32, 1] } }} exit={{ opacity: 0, height: 0, transition: { duration: 0.18, ease: [0.23, 1, 0.32, 1] } }} className="lg:hidden overflow-hidden bg-white">
            <div className="px-6 py-4 flex flex-col">
              {NAV.map((item) => (
                <button key={item.label} onClick={() => go(item)} className="py-3 text-left text-lg font-semibold text-night">
                  {item.label}
                </button>
              ))}
              <a href="https://kart.guma.one" target="_blank" rel="noopener" className="mt-4 text-center px-5 py-3 rounded-full bg-sunink text-white font-semibold transition-transform duration-150 active:scale-[0.97]">
                Start with Guma Kart<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
