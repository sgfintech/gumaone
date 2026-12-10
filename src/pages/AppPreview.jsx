import React from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { APPS, MARQUEE_LOGOS } from "@/lib/apps";
import { productByKey, COMPANY } from "@/lib/company";
import { WAITLIST } from "@/lib/waitlist";
import { PageShell, StageBadge, InvestorCta } from "@/components/site/Kit";

/* One product's page. Core products use the verified stage register; upcoming concepts are labelled as such. */
export default function AppPreview() {
  const { key } = useParams();
  const app = APPS.find((item) => item.key === key);
  const core = productByKey[key];

  if (!app) {
    return (
      <PageShell>
        <div className="max-w-3xl mx-auto px-6 py-32 text-center">
          <h1 className="t-head">Product not found</h1>
          <p className="mt-6"><Link to="/apps" className="font-semibold underline decoration-sun underline-offset-4">See the nine intelligent tools</Link></p>
        </div>
      </PageShell>
    );
  }

  const logo = MARQUEE_LOGOS[key] || (app.image?.startsWith("/logos/") ? app.image : null);

  return (
    <PageShell>
      <div className="max-w-5xl mx-auto px-6 pt-12 pb-20">
        <Link to="/apps" className="inline-flex items-center gap-2 t-small font-semibold text-slate2 hover:text-night"><ArrowLeft size={16} /> All tools</Link>
        <div className="mt-12 grid md:grid-cols-2 gap-12 items-center">
          <div>
            {core ? (
              <StageBadge stage={core.stage} />
            ) : (
              <span className="inline-flex rounded-full bg-white ring-1 ring-tone-3 px-3 py-1 text-[13px] font-semibold text-slate2">Upcoming concept · not one of the nine tools</span>
            )}
            <h1 className="mt-6 t-display lg:!text-[clamp(2.5rem,1.6rem+2vw,3.5rem)]">{core?.name || app.name}</h1>
            <p className="mt-4 t-lead font-semibold">{core?.purpose || app.tagline}</p>
            <p className="mt-4 text-slate2">{app.description}</p>
          </div>
          <div className="rounded-[24px] bg-tone p-10 flex items-center justify-center min-h-[240px]">
            {logo ? <img src={logo} alt={`${app.name} logo`} className="w-full max-h-40 object-contain" /> : <span className="t-head">{app.name}</span>}
          </div>
        </div>

        {core && (
          <dl className="mt-14 grid sm:grid-cols-3 gap-4">
            {[["Who it is for", core.customer], ["The problem", core.problem], ["Role in GUMA OS", core.osRole]].map(([k, v]) => (
              <div key={k} className="rounded-2xl bg-tone p-5">
                <dt className="t-small font-bold text-slate2">{k}</dt>
                <dd className="mt-2">{v}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-10 flex flex-wrap items-center gap-4">
          {core?.preview && (
            <a href={core.preview} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 rounded-full bg-sunink px-6 py-3 font-semibold text-white transition-[transform,background-color] duration-200 hover:bg-night active:scale-[0.97]">
              {core.stage === "live" ? `Open ${core.name}` : "Open the public preview"} <ArrowUpRight size={16} />
            </a>
          )}
          {core && !core.preview && WAITLIST[core.key] && (
            <Link to={`/waitlist/${core.key}`} className="inline-flex items-center rounded-full bg-sunink px-6 py-3 font-semibold text-white transition-[transform,background-color] duration-200 hover:bg-night active:scale-[0.97]">
              Join the {core.name} waitlist
            </Link>
          )}
          <a href={`mailto:${COMPANY.generalEmail}?subject=${encodeURIComponent(`${app.name}: updates`)}`} className="inline-flex items-center rounded-full ring-1 ring-tone-3 px-6 py-3 font-semibold transition-[transform,background-color] duration-200 hover:bg-tone active:scale-[0.97]">
            Ask for updates by email
          </a>
        </div>
      </div>
      <InvestorCta />
    </PageShell>
  );
}
