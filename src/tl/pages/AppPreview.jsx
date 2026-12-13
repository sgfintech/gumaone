import React from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { APPS, MARQUEE_LOGOS } from "@/tl/lib/apps";
import { productByKey, COMPANY } from "@/tl/lib/company";
import { WAITLIST } from "@/tl/lib/waitlist";
import { PageShell, StageBadge, InvestorCta } from "@/tl/components/site/Kit";

/* One product's page. Core products use the verified stage register; upcoming concepts are labelled as such. */
export default function AppPreview() {
  const { key } = useParams();
  const app = APPS.find((item) => item.key === key);
  const core = productByKey[key];

  if (!app) {
    return (
      <PageShell>
        <div className="max-w-3xl mx-auto px-6 py-32 text-center">
          <h1 className="t-head">Hindi mahanap ang product</h1>
          <p className="mt-6"><Link to="/apps" className="font-semibold underline decoration-sun underline-offset-4">Tingnan ang intelligent tools</Link></p>
        </div>
      </PageShell>
    );
  }

  const logo = MARQUEE_LOGOS[key] || (app.image?.startsWith("/logos/") ? app.image : null);

  return (
    <PageShell>
      <div className="max-w-5xl mx-auto px-6 pt-12 pb-20">
        <Link to="/apps" className="inline-flex items-center gap-2 t-small font-semibold text-slate2 hover:text-night"><ArrowLeft size={16} /> Lahat ng tools</Link>
        <div className="mt-12 grid md:grid-cols-2 gap-12 items-center">
          <div>
            {core ? (
              <StageBadge stage={core.stage} />
            ) : (
              <span className="inline-flex rounded-full bg-white ring-1 ring-tone-3 px-3 py-1 text-[13px] font-semibold text-slate2">Darating pang concept · hindi kasama sa mga tool ng GUMA OS</span>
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
            {[["Para kanino ito", core.customer], ["Ang problema", core.problem], ["Role nito sa GUMA OS", core.osRole]].map(([k, v]) => (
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
              {core.stage === "live" ? `Buksan ang ${core.name}` : "Buksan ang public preview"} <ArrowUpRight size={16} />
            </a>
          )}
          {core && !core.preview && WAITLIST[core.key] && (
            <Link to={`/waitlist/${core.key}`} className="inline-flex items-center rounded-full bg-sunink px-6 py-3 font-semibold text-white transition-[transform,background-color] duration-200 hover:bg-night active:scale-[0.97]">
              Sumali sa {core.name} waitlist
            </Link>
          )}
          <a href={`mailto:${COMPANY.generalEmail}?subject=${encodeURIComponent(`${app.name}: mga update`)}`} className="inline-flex items-center rounded-full ring-1 ring-tone-3 px-6 py-3 font-semibold transition-[transform,background-color] duration-200 hover:bg-tone active:scale-[0.97]">
            Humiling ng updates sa email
          </a>
        </div>
      </div>
      <InvestorCta />
    </PageShell>
  );
}
