import React, { useId, useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Mail, Link2, ArrowUpRight } from "lucide-react";
import { base44 } from "@/tl/api/base44Client";
import { appParams } from "@/tl/lib/app-params";
import { COMPANY, PRODUCTS } from "@/tl/lib/company";
import { BUSINESS_TYPES, ROLES } from "@/tl/lib/waitlist";
import { track } from "@/tl/lib/track";

/*
  Waitlist sign-up for one product. Same storage rule as the investor form: saved to the
  Base44 WaitlistSignup entity when the backend is connected; otherwise the visitor's
  email app opens with the sign-up written out, and the form says so. It never claims a
  place was saved when it was not.

  Built to be quick to finish: two fields and one tick are required; the business details
  are optional and folded away. The thank-you state gives a next step (share it, try a
  live app) instead of a dead end.
*/
const LIVE = PRODUCTS.filter((p) => p.stage === "live" && p.preview);
const EMPTY = { name: "", email: "", business: "", town: "", business_type: "", role: ROLES[0], consent: false, website: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/* The WaitlistSignup `role` field is an enum, so the stored value stays as-is and only the visible label is translated. */
const ROLE_LABELS = {
  "I run a business": "May negosyo ako",
  "I want to invest": "Gusto kong mag-invest",
  "I want to partner": "Gusto kong makipag-partner",
};

export default function WaitlistForm({ appKey, appName, onDark = false }) {
  const uid = useId();
  const [v, setV] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [state, setState] = useState("idle"); // idle | saving | saved | mailed
  const set = (k) => (e) => setV({ ...v, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });
  const merchant = v.role === ROLES[0];

  const submit = async (e) => {
    e.preventDefault();
    if (v.website) return; // honeypot
    const errs = {};
    if (!v.name.trim()) errs.name = "Ilagay ang pangalan mo.";
    if (!EMAIL_RE.test(v.email.trim())) errs.email = "Maglagay ng tamang email address.";
    if (!v.consent) errs.consent = "Kumpirmahin na puwede ka naming i-email tungkol dito.";
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`${uid}-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setState("saving");
    const record = {
      app: appKey,
      name: v.name.trim(),
      email: v.email.trim(),
      business: v.business.trim(),
      town: v.town.trim(),
      business_type: merchant ? v.business_type : "",
      role: v.role,
      consent: true,
      source_page: `waitlist/${appKey}`,
    };
    if (appParams.appId && base44.entities?.WaitlistSignup) {
      try {
        await base44.entities.WaitlistSignup.create(record);
        setState("saved");
        track("waitlist_saved", { app: appKey, role: v.role });
        return;
      } catch {
        /* fall through to email so the sign-up is never lost silently */
      }
    }
    const body = [
      `Waitlist: ${appName}`,
      `Pangalan: ${record.name}`,
      `Email: ${record.email}`,
      `Ako ay: ${record.role}`,
      `Negosyo: ${record.business || "-"}`,
      `Uri ng negosyo: ${record.business_type || "-"}`,
      `Bayan: ${record.town || "-"}`,
    ].join("\n");
    window.location.href = `mailto:${COMPANY.generalEmail}?subject=${encodeURIComponent(`Waitlist: ${appName}`)}&body=${encodeURIComponent(body)}`;
    setState("mailed");
    track("waitlist_mailto", { app: appKey, role: v.role });
  };

  if (state === "saved") return <Saved appKey={appKey} appName={appName} merchant={merchant} />;

  const field = "mt-2 w-full rounded-xl bg-white px-4 py-3 text-night ring-1 ring-tone-3 placeholder:text-slate2/70 focus:outline-none focus:ring-2 focus:ring-sunink";
  const label = "block font-semibold text-night";
  const err = (k) => errors[k] && <p id={`${uid}-${k}-err`} className="mt-1.5 t-small font-semibold text-[#B42318]">{errors[k]}</p>;
  const aria = (k) => ({ id: `${uid}-${k}`, "aria-invalid": !!errors[k] || undefined, "aria-describedby": errors[k] ? `${uid}-${k}-err` : undefined });

  return (
    <form onSubmit={submit} noValidate className={`rounded-[24px] p-6 sm:p-8 text-night ${onDark ? "bg-white" : "bg-tone"}`}>
      <h2 className="t-lead font-spartan font-bold">Sumali sa {appName} waitlist</h2>
      <fieldset className="mt-5">
        <legend className={label}>Sumasali ako dahil</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {ROLES.map((r) => (
            <label key={r} className={`cursor-pointer rounded-full px-4 py-2 font-semibold transition-[transform,background-color,color] duration-150 active:scale-[0.97] has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-sunink has-[:focus-visible]:ring-offset-2 ${v.role === r ? "bg-night text-white" : "bg-white text-night hover:bg-tone-2"}`}>
              <input type="radio" name={`${uid}-role`} value={r} checked={v.role === r} onChange={set("role")} className="sr-only" />
              {ROLE_LABELS[r] || r}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-5 grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${uid}-name`} className={label}>Pangalan mo</label>
          <input {...aria("name")} type="text" autoComplete="name" maxLength={120} value={v.name} onChange={set("name")} className={field} />
          {err("name")}
        </div>
        <div>
          <label htmlFor={`${uid}-email`} className={label}>Email</label>
          <input {...aria("email")} type="email" autoComplete="email" maxLength={254} value={v.email} onChange={set("email")} className={field} />
          {err("email")}
        </div>
        <details className="sm:col-span-2 group/more rounded-xl bg-white/70 px-4 py-3">
          <summary className="cursor-pointer list-none font-semibold text-night flex items-center justify-between gap-3">
            <span>{merchant ? "Ikwento ang negosyo mo" : "Ikwento ang organisasyon mo"} <span className="font-normal text-slate2">(opsyonal)</span></span>
            <span aria-hidden="true" className="text-sunink transition-transform duration-200 group-open/more:rotate-45 text-xl leading-none">+</span>
          </summary>
          <p className="mt-2 t-small text-slate2">Malaking tulong ito para mabuo ang {appName} ayon sa mga negosyong tulad ng sa iyo.</p>
          <div className="mt-3 grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor={`${uid}-business`} className={label}>{merchant ? "Pangalan ng negosyo" : "Organisasyon"}</label>
              <input id={`${uid}-business`} type="text" autoComplete="organization" maxLength={160} value={v.business} onChange={set("business")} className={field} />
            </div>
            <div>
              <label htmlFor={`${uid}-town`} className={label}>Bayan o city</label>
              <input id={`${uid}-town`} type="text" autoComplete="address-level2" maxLength={120} value={v.town} onChange={set("town")} className={field} placeholder="Porac, Pampanga" />
            </div>
            {merchant && (
              <div className="sm:col-span-2">
                <label htmlFor={`${uid}-business_type`} className={label}>Anong klaseng negosyo?</label>
                <select id={`${uid}-business_type`} value={v.business_type} onChange={set("business_type")} className={field}>
                  <option value="">Pumili ng isa</option>
                  {BUSINESS_TYPES.map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
            )}
          </div>
        </details>
        <div className="hidden" aria-hidden="true">
          <label htmlFor={`${uid}-website`}>Website</label>
          <input id={`${uid}-website`} type="text" tabIndex={-1} autoComplete="off" value={v.website} onChange={set("website")} />
        </div>
        <div className="sm:col-span-2">
          <label className="flex items-start gap-3 cursor-pointer">
            <input {...aria("consent")} type="checkbox" checked={v.consent} onChange={set("consent")} className="mt-1 h-5 w-5 shrink-0 accent-sunink" />
            <span>
              Puwedeng i-email ako ng Guma One tungkol sa {appName} at sa invitation ko. Puwede kong ipatanggal ang details ko anumang oras.{" "}
              <Link to="/privacy-policy" className="underline decoration-sun underline-offset-4">Privacy policy</Link>
            </span>
          </label>
          {err("consent")}
        </div>
      </div>
      <button type="submit" disabled={state === "saving"} className="mt-6 w-full sm:w-auto inline-flex justify-center items-center gap-2 rounded-full bg-sunink text-white px-8 py-4 font-semibold transition-[transform,background-color] duration-200 hover:bg-night active:scale-[0.97] disabled:opacity-60">
        {state === "saving" ? "Sine-save ang slot mo…" : "I-save ang slot ko"}
      </button>
      <p className="mt-3 t-small text-slate2">Libre. Walang payment details. Isang email kapag ready na ang invitation mo, at updates lang kung gusto mo.</p>
      {state === "mailed" && (
        <div role="status" className="mt-6 flex gap-3 rounded-xl bg-white p-4">
          <Mail size={20} className="shrink-0 mt-0.5 text-sunink" />
          <p>
            Dapat nagbukas na ang email app mo na may nakasulat nang sign-up. <strong>Mase-save lang ang slot mo kapag pinindot mo ang send doon.</strong> Kung walang nagbukas, sumulat sa{" "}
            <a href={`mailto:${COMPANY.generalEmail}`} className="font-semibold underline decoration-sun underline-offset-4">{COMPANY.generalEmail}</a>.
          </p>
        </div>
      )}
    </form>
  );
}

/* The end of the sign-up is the moment people remember: say what happens next, make
   sharing one tap, and point to the apps they can use today. */
function Saved({ appKey, appName, merchant }) {
  const [copied, setCopied] = useState(false);
  const url = typeof window !== "undefined" ? window.location.href.split("#")[0] : `https://www.guma.one/waitlist/${appKey}`;
  const text = `Bagong sali lang ako sa ${appName} waitlist ng Guma One. Sumali dito:`;
  const share = [
    ["Facebook", `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`],
    ["Viber", `viber://forward?text=${encodeURIComponent(`${text} ${url}`)}`],
    ["WhatsApp", `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`],
  ];
  const copy = async () => {
    try { await navigator.clipboard.writeText(url); setCopied(true); track("waitlist_share", { app: appKey, via: "copy" }); } catch { /* clipboard blocked */ }
  };
  const chip = "inline-flex items-center gap-1.5 rounded-full bg-tone px-4 py-2 font-semibold text-night transition-[transform,background-color] duration-150 hover:bg-tone-2 active:scale-[0.97]";
  return (
    <div role="status" className="rounded-[24px] bg-white p-6 sm:p-8 text-night ring-1 ring-tone-2">
      <CheckCircle2 className="text-leaf" size={36} />
      <h3 className="mt-4 t-lead font-spartan font-bold">Nasa {appName} waitlist ka na.</h3>
      <ul className="mt-4 space-y-2 text-night">
        <li>Naka-save ang slot mo ayon sa order ng pagsali mo.</li>
        <li>Central Luzon businesses ang unang ini-invite.</li>
        <li>Ie-email ka namin kapag ready na ang invitation mo.</li>
      </ul>

      <p className="mt-7 font-semibold">May kakilala kang negosyong kailangan nito? Ipadala sa kanila.</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {share.map(([name, href]) => (
          <a key={name} href={href} target="_blank" rel="noopener" onClick={() => track("waitlist_share", { app: appKey, via: name })} className={chip}>{name}</a>
        ))}
        <button type="button" onClick={copy} className={chip}><Link2 size={16} aria-hidden="true" />{copied ? "Nakopya ang link" : "Kopyahin ang link"}</button>
      </div>

      {merchant ? (
        <>
          <p className="mt-7 font-semibold">Habang naghihintay, itong mga GUMA tool, gumagana na ngayon:</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {LIVE.map((a) => (
              <a key={a.key} href={a.preview} target="_blank" rel="noopener" className={chip}>
                <img src={a.icon} alt="" width={20} height={20} className="size-5 object-contain" />{a.name} <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ))}
          </div>
        </>
      ) : (
        <p className="mt-7"><Link to="/investors#contact" className="font-semibold underline decoration-sun decoration-2 underline-offset-4">I-request ang investor brief</Link></p>
      )}
    </div>
  );
}
