import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Stagger, Item } from "./Payong";
import { APPS, CORE_APPS, UPCOMING_APPS } from "@/tl/lib/apps";

/* The investor case in one band on the home page; the full story lives on /investors. */
export default function InvestorBand() {
  const live = APPS.filter((a) => a.status === "live" || a.status === "beta").length;
  const facts = [
    ["~70M", "small businesses across Southeast Asia"],
    [String(CORE_APPS.length), `core apps, ${live} live or in beta, ${UPCOMING_APPS.length} more in the works`],
    ["₱5M", "pre-seed round being explored"],
  ];
  return (
    <section id="investors" className="bg-white px-3 md:px-5 scroll-mt-24">
      <div className="bg-night text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28 grid lg:grid-cols-12 gap-12 lg:gap-10 items-end">
          <Stagger className="lg:col-span-6">
            <Item as="p" className="font-semibold text-sun">For investors</Item>
            <Item as="h2" className="mt-4 t-head max-w-[15ch]">Starting in the Philippines. Built for the region.</Item>
            <Item as="p" className="mt-6 text-haze max-w-[44ch]">
              Every app is being built to share one account, payments, AI and delivery engine. We start with Filipino merchants, then take it across Southeast Asia: Indonesia, Vietnam, Thailand, Malaysia and Singapore. Angel, institutional and individual investors can all start a conversation.
            </Item>
            <Item className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link to="/investors" className="group inline-flex items-center gap-2 rounded-full bg-sun text-night px-7 py-4 font-semibold transition-[transform,background-color] duration-200 hover:bg-white hover:-translate-y-0.5 active:scale-[0.97]">
                See the investor case <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <a href="mailto:ceo@sggwebs.com?subject=Guma%20One%20investor%20brief%20request" className="font-semibold underline decoration-sun decoration-2 underline-offset-[6px] hover:decoration-white">
                Request the brief
              </a>
            </Item>
          </Stagger>
          <Stagger as="dl" className="lg:col-span-6 grid grid-cols-3 gap-6 border-t border-white/15 pt-8">
            {facts.map(([v, l]) => (
              <Item key={l}>
                <dt className="display t-head text-white">{v}</dt>
                <dd className="mt-2 t-small text-haze leading-snug">{l}</dd>
              </Item>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
