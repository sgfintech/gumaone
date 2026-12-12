import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const SIGNUP = "/signup?entry=guma-commerce";

export default function FinalConversionBanner() {
  return (
    <section data-testid="final-cta" className="bg-white px-3 pb-3 md:px-5 md:pb-5">
      <div className="relative overflow-hidden rounded-[28px] bg-[#0D243D] px-6 py-16 text-white md:px-10 md:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-[#8DC63F]/15 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 left-1/3 size-72 rounded-full bg-[#2DD4BF]/10 blur-2xl"
        />
        <div className="relative mx-auto max-w-7xl">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#A7F3D0]">Start with Guma Commerce</p>
          <h2 className="mt-4 max-w-[20ch] font-spartan text-[clamp(2rem,1.5rem+2.6vw,3.75rem)] font-bold leading-[1.03] tracking-[-0.03em]">
            Ready to replace chat chaos with one operating system?
          </h2>
          <p className="mt-5 max-w-[54ch] text-[16px] leading-relaxed text-white/70">
            Join Philippine merchants running their chats, orders, payments, and deliveries on Guma OS.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to={SIGNUP}
              data-testid="final-start-free"
              className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-sun px-6 py-3.5 text-[14px] font-semibold text-night transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sun/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D243D] active:scale-[0.98]"
            >
              Create Free Guma OS Account
              <ArrowRight size={17} className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <Link
              to="/#modules"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            >
              See the Modules
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
