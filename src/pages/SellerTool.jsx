import React from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, Check } from "lucide-react";
import { PageShell, Section } from "@/components/site/Kit";
import { PreviewStrip, StatusBadge, ConfirmChip, SellerButton } from "@/components/site/SellerKit";
import { productByKey } from "@/lib/company";
import { SELLER_TOOLS } from "@/lib/sellers";

/* One tool's merchant page (preview): hero, the problem, what it does with a status per feature, how it works, closing. */
export default function SellerTool() {
  const { key } = useParams();
  const page = SELLER_TOOLS[key];
  const tool = productByKey[key];
  if (!page || !tool) return <Navigate to="/sellers" replace />;

  return (
    <PageShell>
      <PreviewStrip />
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 pt-10 md:pt-16 pb-16 md:pb-20">
          <Link to="/sellers" className="inline-flex items-center gap-2 t-small font-semibold text-slate2 hover:text-night"><ArrowLeft size={16} /> All of GUMA OS</Link>
          <div className="mt-8 flex items-center gap-4">
            <img src={tool.icon} alt="" className="size-14 rounded-2xl object-contain" />
            <div>
              <p className="font-spartan font-bold text-[1.375rem] text-night leading-tight">{tool.name}</p>
              <p className="t-small text-slate2">{page.badge}</p>
            </div>
          </div>
          <h1 className="mt-8 t-display lg:!text-[clamp(2.5rem,1.4rem+2.6vw,3.75rem)] max-w-[20ch]">{page.headline}</h1>
          <p className="mt-6 t-lead text-slate2 max-w-[56ch]">{page.sub}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <SellerButton to={page.cta.to} href={page.cta.href}>{page.cta.label}</SellerButton>
          </div>
          {page.small && <p className="mt-4 t-small text-slate2">{page.small.text} {page.small.confirm && <ConfirmChip />}</p>}
        </div>
      </section>

      <Section tone="tone" title={page.problemTitle}>
        <ul className="mt-10 grid md:grid-cols-3 gap-4">
          {page.problems.map(([t, b]) => (
            <li key={t} className="rounded-[24px] bg-white p-6">
              <h3 className="t-lead font-semibold">{t}</h3>
              <p className="mt-2 text-slate2">{b}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title={page.featuresTitle}>
        <ul className="mt-10 grid md:grid-cols-2 gap-4">
          {page.features.map(([t, b, status, confirm]) => (
            <li key={t} className="flex flex-col rounded-[24px] bg-tone p-6">
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge status={status} />
                {confirm && <ConfirmChip />}
              </div>
              <h3 className="mt-3 t-lead font-semibold">{t}</h3>
              <p className="mt-2 text-slate2">{b}</p>
            </li>
          ))}
        </ul>
        {page.extra && (
          <div className="mt-6 rounded-[24px] ring-1 ring-tone-3 p-6">
            <h3 className="font-semibold">{page.extra.title}</h3>
            <ul className="mt-3 grid sm:grid-cols-2 gap-2">
              {page.extra.items.map((it) => <li key={it} className="flex gap-2 text-slate2"><Check size={18} className="mt-0.5 shrink-0 text-leaf" />{it}</li>)}
            </ul>
          </div>
        )}
      </Section>

      <Section tone="tone" title="How it works">
        <ol className="mt-10 grid md:grid-cols-3 gap-4">
          {page.steps.map((s, i) => (
            <li key={s} className="rounded-[24px] bg-white p-6">
              <span className="grid size-8 place-items-center rounded-full bg-sunink font-spartan font-bold text-white">{i + 1}</span>
              <p className="mt-4 t-lead">{s}</p>
            </li>
          ))}
        </ol>
        {page.note && <p className="mt-6 t-small text-slate2">{page.note}</p>}
      </Section>

      <section className="bg-white px-3 md:px-5 pb-3 md:pb-5">
        <div className="bg-night text-white rounded-[28px]">
          <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <h2 className="t-head max-w-[20ch]">{page.closing.title}</h2>
            <SellerButton to={page.closing.to} href={page.closing.href} onDark>{page.closing.label}</SellerButton>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
