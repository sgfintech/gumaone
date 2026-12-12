import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, Menu, X } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";

const SIGNUP = "/signup?entry=guma-commerce";

const MAIN_LINKS = [
  { label: "Guma Commerce", to: "/sellers/gumachat" },
  { label: "Modules", to: "/#modules" },
  { label: "How It Works", to: "/ecosystem" },
  { label: "Investors", to: "/investors" },
];

function GumaOsLogo() {
  return (
    <Link to="/" aria-label="GUMA OS home" className="flex min-w-0 shrink-0 items-center gap-2">
      <img src="/logos/guma-os-mark.svg" alt="" className="size-8 shrink-0 sm:size-9" />
      <img src="/logos/guma-os-wordmark-light.svg" alt="GUMA OS" className="h-4 w-auto shrink-0 sm:h-6" />
    </Link>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const headerRef = useRef(null);
  const location = useLocation();
  const { navigateToLogin } = useAuth();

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
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!open) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      if (!headerRef.current?.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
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
    navigateToLogin();
  };

  return (
    <header
      ref={headerRef}
      data-testid="navbar"
      className={`fixed inset-x-0 top-0 z-50 border-b border-tone-3/70 bg-white transition-shadow duration-300 ${
        scrolled ? "shadow-[0_1px_0_rgba(16,24,40,0.05),0_10px_30px_-18px_rgba(15,47,81,0.32)]" : ""
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <GumaOsLogo />

        <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
          {MAIN_LINKS.map((item) => {
            const active = item.to.startsWith("/#") ? false : location.pathname === item.to;
            return (
              <Link
                key={item.label}
                to={item.to}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-3 py-2 text-[14px] font-semibold whitespace-nowrap transition-colors hover:bg-tone ${
                  active ? "text-sunink" : "text-night/80 hover:text-night"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <button
            type="button"
            onClick={login}
            className="rounded-full px-3.5 py-2 text-[14px] font-semibold text-night/75 transition-colors hover:bg-tone hover:text-night"
          >
            Log In
          </button>
          <Link
            to={SIGNUP}
            className="group inline-flex min-h-11 items-center gap-1.5 rounded-full bg-sunink px-5 py-2.5 text-[14px] font-semibold text-white transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-night active:scale-[0.97]"
          >
            Start Free
            <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <Link
            to={SIGNUP}
            className="inline-flex min-h-10 items-center gap-1 rounded-full bg-sunink px-3.5 py-2 text-[12.5px] font-semibold text-white transition-colors hover:bg-night"
          >
            Start Free
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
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

      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-20 z-40 overflow-y-auto overscroll-contain border-t border-tone-3 bg-white shadow-2xl lg:hidden"
        >
          <nav aria-label="Mobile" className="flex min-h-full flex-col px-6 py-4">
            {MAIN_LINKS.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setOpen(false)}
                className="border-b border-tone-3 py-4 text-[17px] font-semibold text-night"
              >
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={login}
              className="mt-5 rounded-full border border-tone-3 px-4 py-3 text-[15px] font-semibold text-night"
            >
              Log In
            </button>
            <Link
              to={SIGNUP}
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-sunink px-5 py-3.5 text-[15px] font-semibold text-white"
            >
              Start Free
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <div className="mt-auto border-t border-tone-3 pt-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate2">GUMA OS by Guma One</p>
              <p className="mt-1 text-[12px] leading-snug text-slate2">Pampanga, Philippines.</p>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
