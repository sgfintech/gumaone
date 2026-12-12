import React, { useMemo, useState } from "react";
import { ArrowRight, BookOpen, ChevronDown, Mail, Search } from "lucide-react";
import { PageShell } from "@/components/site/Kit";
import { SellerButton } from "@/components/site/SellerKit";
import FAQS, { FAQ_CATEGORIES } from "@/lib/faqs";

function matches(faq, query) {
  const haystack = `${faq.question} ${faq.answer} ${faq.tags.join(" ")}`.toLowerCase();
  return haystack.includes(query.toLowerCase());
}

export default function FAQ() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    return FAQS.filter((faq) => {
      const categoryMatch = category === "All" || faq.category === category;
      return categoryMatch && (!query.trim() || matches(faq, query.trim()));
    });
  }, [query, category]);

  const grouped = useMemo(() => {
    return FAQ_CATEGORIES.map((name) => ({
      name,
      items: filtered.filter((faq) => faq.category === name),
    })).filter((group) => group.items.length > 0);
  }, [filtered]);

  return (
    <PageShell>
      <section className="border-b border-tone-3 bg-white">
        <div className="mx-auto max-w-7xl px-6 pb-12 pt-16 md:pb-16 md:pt-24">
          <p className="font-spartan font-bold text-sunink">Help Center &amp; Guides</p>
          <h1 className="mt-3 t-display max-w-[18ch]">Questions, answered plainly.</h1>
          <p className="mt-6 max-w-[58ch] t-lead text-slate2">
            Facts about GUMA OS, GumaKart, payments, delivery and your customer data. If something
            is not here, ask the team directly.
          </p>

          <div className="mt-8 max-w-2xl">
            <label htmlFor="faq-search" className="sr-only">Search FAQs</label>
            <div className="flex items-center gap-3 rounded-2xl border border-tone-3 bg-tone px-4 py-3 focus-within:border-sunink">
              <Search size={18} className="shrink-0 text-slate2" aria-hidden="true" />
              <input
                id="faq-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search: payments, free, customer list…"
                className="w-full bg-transparent text-sm text-night outline-none placeholder:text-slate2/70"
              />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {["All", ...FAQ_CATEGORIES].map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => setCategory(name)}
                aria-pressed={category === name}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  category === name
                    ? "border-sunink bg-sunink text-white"
                    : "border-tone-3 bg-white text-slate2 hover:border-sunink hover:text-night"
                }`}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-tone">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
          {grouped.length === 0 ? (
            <div className="rounded-[24px] bg-white p-8 ring-1 ring-tone-3">
              <p className="font-semibold text-night">No matching answer yet.</p>
              <p className="mt-2 text-slate2">
                Try a broader search, or email <a className="font-semibold underline decoration-sun decoration-2 underline-offset-4" href="mailto:info@sggwebs.com">info@sggwebs.com</a>.
              </p>
            </div>
          ) : (
            <div className="space-y-10">
              {grouped.map((group) => (
                <section key={group.name} aria-labelledby={`faq-${group.name.replace(/\s+/g, "-")}`}>
                  <div className="flex items-center gap-2">
                    <BookOpen size={16} className="text-sunink" aria-hidden="true" />
                    <h2 id={`faq-${group.name.replace(/\s+/g, "-")}`} className="text-sm font-bold uppercase tracking-[0.14em] text-slate2">
                      {group.name}
                    </h2>
                  </div>
                  <div className="mt-3 divide-y divide-tone-3 overflow-hidden rounded-[24px] bg-white ring-1 ring-tone-3">
                    {group.items.map((faq) => (
                      <details key={faq.id} className="group px-5 py-5 sm:px-6">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-night">
                          <span>{faq.question}</span>
                          <ChevronDown size={18} className="shrink-0 text-sunink transition-transform group-open:rotate-180" aria-hidden="true" />
                        </summary>
                        <p className="mt-3 max-w-[75ch] text-sm leading-relaxed text-slate2">{faq.answer}</p>
                      </details>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}

          <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-[24px] bg-white p-6 ring-1 ring-tone-3">
            <div className="flex-1">
              <p className="font-semibold text-night">Still stuck?</p>
              <p className="mt-1 text-sm text-slate2">Tell us the tool, the order and what happened. We’ll answer.</p>
            </div>
            <a
              href="mailto:info@sggwebs.com?subject=FAQ%20question"
              className="inline-flex items-center gap-2 rounded-full bg-sunink px-5 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 hover:bg-night"
            >
              <Mail size={16} aria-hidden="true" />
              Ask the team
            </a>
            <SellerButton to="/pricing" quiet>View pricing</SellerButton>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-10">
          <p className="max-w-[52ch] text-sm text-slate2">
            Ready to try it? Start with a free GumaKart store and bring your next chat into one clean order.
          </p>
          <SellerButton href="https://kart.guma.one">
            Start with GumaKart <ArrowRight size={16} aria-hidden="true" />
          </SellerButton>
        </div>
      </section>
    </PageShell>
  );
}
