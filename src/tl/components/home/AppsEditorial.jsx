import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Stagger, Item } from "./Payong";
import { APPS, CORE_APPS, UPCOMING_APPS, STATUS } from "@/tl/lib/apps";

/*
  The seven core apps of GUMA OS lead, as numbered rows with their app icons.
  "What do you do?" dims the ones that are not for you, so the list never jumps.
  The upcoming apps sit underneath as a quiet, grey strip.
*/
const CHOICES = [
  { key: "all", label: "Everything" },
  { key: "sell", label: "I sell things" },
  { key: "family", label: "For my family" },
  { key: "road", label: "Rider or logistics" },
  { key: "behind", label: "Behind it all" },
];

const STATUS_TONE = { live: "text-leaf", beta: "text-leaf", mvp: "text-night-3", building: "text-night-3", soon: "text-slate2" };
const byKey = Object.fromEntries(APPS.map((a) => [a.key, a]));

function CoreRow({ core, index, on }) {
  const app = byKey[core.key];
  const isAvailable = (app.status === "live" || app.status === "beta") && !!app.url;
  const props = isAvailable ? { href: app.url, target: "_blank", rel: "noopener" } : { href: `/apps/${app.key}` };
  return (
    <a
      {...props}
      className={`group grid grid-cols-[auto_56px_1fr] sm:grid-cols-[48px_64px_1fr_auto] gap-x-4 sm:gap-x-6 items-center py-6 border-t border-tone-2 transition-opacity duration-300 ${on ? "opacity-100" : "opacity-30 hover:opacity-70"}`}
    >
      <span className="font-spartan font-bold text-slate2 tabular-nums t-small sm:text-base w-6 sm:w-auto">{String(index + 1).padStart(2, "0")}</span>
      <img src={core.icon} alt="" loading="lazy" decoding="async" className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl transition-transform duration-500 group-hover:scale-105" />
      <div className="min-w-0">
        <p className="t-small font-semibold text-sunink">{core.role}</p>
        <h3 className="mt-0.5 font-spartan font-bold text-[22px] sm:text-[26px] leading-tight tracking-[-0.02em] text-night group-hover:text-sunink transition-colors">
          {core.name}
          <ArrowUpRight size={18} className="inline ml-1 -mt-1 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </h3>
        <p className="mt-1 text-night max-w-[52ch]">{app.pitch}</p>
        <p className={`sm:hidden mt-2 t-small font-semibold ${STATUS_TONE[app.status]}`}>{STATUS[app.status].label}</p>
      </div>
      <span className={`hidden sm:block t-small font-semibold whitespace-nowrap ${STATUS_TONE[app.status]}`}>{STATUS[app.status].label}</span>
    </a>
  );
}

function UpcomingStrip() {
  return (
    <div className="mt-20 md:mt-24 rounded-[28px] bg-tone p-6 sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="font-semibold text-night">Also in the works</h3>
        <p className="t-small text-slate2">{UPCOMING_APPS.length} more apps from the same team. Not part of the core yet.</p>
      </div>
      <ul className="mt-6 flex flex-wrap gap-2">
        {UPCOMING_APPS.map((a) => (
          <li key={a.key}>
            <a href={`/apps/${a.key}`} title={STATUS[a.status].label} className="inline-flex items-center rounded-full bg-white/70 px-4 py-1.5 text-slate2 transition-colors hover:bg-white hover:text-night">
              <span className="t-small font-semibold">{a.name}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function AppsEditorial() {
  const [who, setWho] = useState("all");

  return (
    <section id="apps" className="bg-white text-night scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6 py-24 md:py-40">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-6 items-end">
          <Stagger className="lg:col-span-6">
            <Item as="h2" className="t-head max-w-[14ch]">Seven core apps. One ecosystem.</Item>
            <Item as="p" className="mt-6 max-w-[42ch]">
              Start with the one your business needs today. Each is being built to work with the others, so you can add the next one when you are ready.
            </Item>
          </Stagger>
          <div className="lg:col-span-6">
            <p className="t-lead font-semibold" id="who-label">What do you do?</p>
            <div role="radiogroup" aria-labelledby="who-label" className="mt-4 flex flex-wrap gap-2">
              {CHOICES.map((c) => {
                const on = who === c.key;
                return (
                  <button
                    key={c.key}
                    role="radio"
                    aria-checked={on}
                    onClick={() => setWho(c.key)}
                    className={`rounded-full px-5 py-3 font-semibold transition-[background-color,color,transform] duration-200 active:scale-[0.97] ${
                      on ? "bg-sunink text-white" : "bg-tone text-night hover:bg-tone-2"
                    }`}
                  >
                    {c.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <Stagger className="mt-16 md:mt-20 border-b border-tone-2">
          {CORE_APPS.map((c, i) => (
            <Item key={c.key}>
              <CoreRow core={c} index={i} on={who === "all" || c.roles.includes(who)} />
            </Item>
          ))}
        </Stagger>

        <UpcomingStrip />
      </div>
    </section>
  );
}
