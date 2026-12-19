import React, { useEffect, useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Check, X } from "lucide-react";
import { Stagger, Item } from "@/components/home/Payong";
import { PageShell, PrimaryLink, SecondaryLink } from "@/components/site/Kit";
import WaitlistForm from "@/components/site/WaitlistForm";
import { PRODUCTS, productByKey } from "@/lib/company";
import { WAITLIST } from "@/lib/waitlist";

/*
  A waitlist page for a core product with no live link yet, built as a short funnel:
  the promise and the form on the first screen, then the pain, the fix, how it joins the
  apps that are already live, why joining now matters, and the investor angle.
*/
const LIVE = PRODUCTS.filter((p) => p.stage === "live" && p.preview);
const COUNT = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight"];

/* On phones the form scrolls out of view; a slim bar keeps the one action in reach. */
function StickyJoin({ name }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const form = document.getElementById("signup");
      if (form) setShow(form.getBoundingClientRect().bottom < 0);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check); };
    window.addEventListener("scroll", onScroll, { passive: true });
    check();
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div className={`lg:hidden fixed inset-x-0 bottom-0 z-30 bg-white px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] pr-20 shadow-[0_-8px_24px_-12px_rgba(15,47,81,0.35)] transition-[transform,opacity] duration-300 ${show ? "translate-y-0 opacity-100" : "translate-y-full opacity-0 pointer-events-none"}`}>
      <a href="#signup" tabIndex={show ? 0 : -1} aria-hidden={!show} className="flex w-full items-center justify-center gap-2 rounded-full bg-sunink px-6 py-3.5 font-semibold text-white transition-transform duration-150 active:scale-[0.97]">
        Save my place <ArrowRight size={18} aria-hidden="true" /><span className="sr-only"> on the {name} waitlist</span>
      </a>
    </div>
  );
}

function JoinButton({ children = "Join the waitlist" }) {
  return (
    <a href="#signup" className="group inline-flex items-center gap-2 rounded-full bg-sunink px-7 py-4 font-semibold text-white transition-[transform,background-color] duration-200 hover:bg-night hover:-translate-y-0.5 active:scale-[0.97]">
      {children} <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" />
    </a>
  );
}

export default function Waitlist() {
  const { key } = useParams();
  const w = WAITLIST[key];
  const p = productByKey[key];
  useEffect(() => {
    if (!w || !p) return undefined;
    const before = document.title;
    document.title = `${p.name} waitlist | Guma One`;
    return () => { document.title = before; };
  }, [w, p]);
  if (!w || !p) return <Navigate to="/apps" replace />;

  return (
    <PageShell>
      {/* 1. The promise, with the form beside it */}
      <section id="join" className="bg-white scroll-mt-40">
        <div className="max-w-7xl mx-auto px-6 pt-12 md:pt-20 pb-20 md:pb-28 grid lg:grid-cols-12 gap-12 items-start">
          <Stagger className="lg:col-span-6 lg:pt-6">
            <Item className="flex items-center gap-4">
              <img src={p.icon} alt="" width={56} height={56} className="size-14 rounded-2xl object-contain" />
              <p className="leading-tight">
                <span className="block font-spartan font-bold text-[1.375rem]">{p.name}</span>
                <span className="text-slate2">In development. Joining the waitlist is free.</span>
              </p>
            </Item>
            <Item as="h1" className="mt-8 t-display lg:!text-[clamp(2.75rem,1.4rem+2.8vw,4.25rem)] max-w-[15ch]">{w.title}</Item>
            <Item as="p" className="mt-6 t-lead text-night max-w-[46ch]">{w.sub}</Item>
            <Item as="ul" className="mt-8 space-y-3 text-night">
              {["Invitations go out in the order people join.", "Central Luzon businesses are invited first.", "It takes a minute. No payment details."].map((t) => (
                <li key={t} className="flex gap-3"><Check size={22} className="shrink-0 text-leaf" aria-hidden="true" />{t}</li>
              ))}
            </Item>
            <Item as="p" className="mt-8 text-slate2 max-w-[46ch]">
              Built in Porac, Pampanga, by a team that ran a print shop and sold on Facebook for twelve years.
            </Item>
            <Item className="mt-8 lg:hidden"><JoinButton /></Item>
          </Stagger>
          <div id="signup" className="lg:col-span-6 scroll-mt-40">
            <WaitlistForm appKey={p.key} appName={p.name} />
          </div>
        </div>
      </section>

      {/* 2. Today, and with the product */}
      <section className="bg-tone">
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-28">
          <Stagger className="max-w-3xl">
            <Item as="h2" className="t-head">The day it replaces.</Item>
          </Stagger>
          <div className="mt-12 grid md:grid-cols-2 gap-4">
            <div className="rounded-[24px] bg-white p-7 sm:p-9">
              <h3 className="t-lead font-spartan font-bold">Today</h3>
              <ul className="mt-6 space-y-5">
                {w.before.map((t) => (
                  <li key={t} className="flex gap-3 text-night"><X size={22} className="shrink-0 mt-0.5 text-[#B42318]" aria-hidden="true" />{t}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-[24px] bg-night text-white p-7 sm:p-9">
              <h3 className="t-lead font-spartan font-bold">With {p.name}</h3>
              <ul className="mt-6 space-y-5">
                {w.after.map((t) => (
                  <li key={t} className="flex gap-3"><Check size={22} className="shrink-0 mt-0.5 text-sun-2" aria-hidden="true" />{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. What it is built to do, set as a list in large type */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-28 grid lg:grid-cols-12 gap-10">
          <Stagger className="lg:col-span-5">
            <Item as="h2" className="t-head">What {p.name} is built to do.</Item>
            <Item className="mt-8"><JoinButton /></Item>
          </Stagger>
          <Stagger as="dl" className="lg:col-span-7 space-y-10">
            {w.features.map(([t, b]) => (
              <Item key={t}>
                <dt className="font-spartan font-bold text-[clamp(1.5rem,1.1rem+1.2vw,2.125rem)] leading-tight">{t}</dt>
                <dd className="mt-3 t-lead text-slate2 max-w-[52ch]">{b}</dd>
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      {/* 4. It joins tools that already work */}
      <section className="bg-tone">
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-28 grid lg:grid-cols-12 gap-10 items-center">
          <Stagger className="lg:col-span-5">
            <Item as="h2" className="t-head">{COUNT[LIVE.length]} tools are live now.</Item>
            <Item as="p" className="mt-5 t-lead text-slate2 max-w-[44ch]">
              {p.name} is being built to plug into them, so a business that uses it will not set up the same products, customers or orders twice.
            </Item>
            <Item as="p" className="mt-6 text-night">
              Connects with: {w.connects.map((k) => productByKey[k]?.name).filter(Boolean).join(", ")}.
            </Item>
          </Stagger>
          <ul className="lg:col-span-7 grid sm:grid-cols-3 gap-4">
            {LIVE.map((a) => (
              <li key={a.key}>
                <a href={a.preview} target="_blank" rel="noopener" className="group flex h-full flex-col rounded-[24px] bg-white p-6 transition-transform duration-200 hover:-translate-y-1 active:scale-[0.97]">
                  <img src={a.icon} alt="" width={48} height={48} className="size-12 object-contain" />
                  <span className="mt-5 font-spartan font-bold text-[1.25rem]">{a.name}</span>
                  <span className="mt-1 text-slate2">{a.function}</span>
                  <span className="mt-auto pt-5 inline-flex items-center gap-1 font-semibold text-sunink">
                    Open it <ArrowUpRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. Why now, said plainly */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-28 grid lg:grid-cols-12 gap-10">
          <Stagger className="lg:col-span-5">
            <Item as="h2" className="t-head">Why join now.</Item>
          </Stagger>
          <Stagger as="dl" className="lg:col-span-7 grid gap-8">
            {[
              ["Your place is set the day you join", "Invitations go out in waitlist order. Joining later means a later invitation."],
              ["You shape what gets built", "Early members are the businesses we call first, and their answers decide what goes into the first version."],
              ["It starts close to home", "The first wave is Central Luzon, from our base in Porac, Pampanga, so local businesses are first in line."],
            ].map(([t, b]) => (
              <Item key={t}>
                <dt className="t-lead font-spartan font-bold">{t}</dt>
                <dd className="mt-2 text-slate2 max-w-[56ch]">{b}</dd>
              </Item>
            ))}
            <Item>
              <dt className="t-lead font-spartan font-bold">What will it cost?</dt>
              <dd className="mt-2 text-slate2 max-w-[56ch]">{w.cost}</dd>
            </Item>
          </Stagger>
        </div>
      </section>

      {/* 6. The investor angle */}
      <section className="bg-white px-3 md:px-5 pb-3 md:pb-5">
        <div className="bg-night text-white rounded-[28px]">
          <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24 grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7">
              <h2 className="t-head max-w-[16ch]">Back {p.name} before it ships.</h2>
              <p className="mt-6 t-lead text-haze max-w-[48ch]">{w.investor}</p>
              <p className="mt-5 text-haze max-w-[52ch]">
                {p.name} is part of what the pre-seed round builds. The round is being prepared now, and the investors who talk to us first see the plan while it can still take their advice.
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-wrap items-center gap-x-8 gap-y-4 lg:justify-end">
              <PrimaryLink to="/investors#contact" onDark>Request the investor brief</PrimaryLink>
              <SecondaryLink to="/investors" onDark>Read the investor case</SecondaryLink>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Last call */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-24 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <h2 className="t-head max-w-[14ch]">Be first in line for {p.name}.</h2>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <JoinButton>Save my place</JoinButton>
            <Link to="/apps" className="font-semibold underline decoration-sun decoration-2 underline-offset-[6px] text-night hover:decoration-night">See all the tools</Link>
          </div>
        </div>
      </section>
      <StickyJoin name={p.name} />
    </PageShell>
  );
}
