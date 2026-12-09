import React, { useId, useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Mail } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { appParams } from "@/lib/app-params";
import { COMPANY } from "@/lib/company";
import { BUSINESS_TYPES, ROLES } from "@/lib/waitlist";
import { track } from "@/lib/track";

/*
  Waitlist sign-up for one product. Same storage rule as the investor form: saved to the
  Base44 WaitlistSignup entity when the backend is connected; otherwise the visitor's
  email app opens with the sign-up written out, and the form says so. It never claims a
  place was saved when it was not.
*/
const EMPTY = { name: "", email: "", business: "", town: "", business_type: "", role: ROLES[0], consent: false, website: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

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
    if (!v.name.trim()) errs.name = "Please enter your name.";
    if (!EMAIL_RE.test(v.email.trim())) errs.email = "Please enter a valid email address.";
    if (merchant && !v.business_type) errs.business_type = "Please choose the closest match.";
    if (!v.consent) errs.consent = "Please confirm we may email you about this.";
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
      `Name: ${record.name}`,
      `Email: ${record.email}`,
      `I am: ${record.role}`,
      `Business: ${record.business || "-"}`,
      `Type: ${record.business_type || "-"}`,
      `Town: ${record.town || "-"}`,
    ].join("\n");
    window.location.href = `mailto:${COMPANY.generalEmail}?subject=${encodeURIComponent(`Waitlist: ${appName}`)}&body=${encodeURIComponent(body)}`;
    setState("mailed");
    track("waitlist_mailto", { app: appKey, role: v.role });
  };

  if (state === "saved") {
    return (
      <div role="status" className="rounded-[24px] bg-white p-8 text-night">
        <CheckCircle2 className="text-leaf" size={32} />
        <h3 className="mt-4 t-lead font-semibold">You are on the {appName} waitlist.</h3>
        <p className="mt-2 text-slate2">We will email you when your invitation is ready. Invitations go out in the order people joined, Central Luzon first.</p>
        {!merchant && (
          <p className="mt-4"><Link to="/investors#contact" className="font-semibold underline decoration-sun decoration-2 underline-offset-4">Request the investor brief</Link></p>
        )}
      </div>
    );
  }

  const field = "mt-2 w-full rounded-xl bg-white px-4 py-3 text-night ring-1 ring-tone-3 placeholder:text-slate2/70 focus:outline-none focus:ring-2 focus:ring-sunink";
  const label = "block font-semibold text-night";
  const err = (k) => errors[k] && <p id={`${uid}-${k}-err`} className="mt-1.5 t-small font-semibold text-[#B42318]">{errors[k]}</p>;
  const aria = (k) => ({ id: `${uid}-${k}`, "aria-invalid": !!errors[k] || undefined, "aria-describedby": errors[k] ? `${uid}-${k}-err` : undefined });

  return (
    <form onSubmit={submit} noValidate className={`rounded-[24px] p-6 sm:p-8 text-night ${onDark ? "bg-white" : "bg-tone"}`}>
      <h2 className="t-lead font-spartan font-bold">Join the {appName} waitlist</h2>
      <fieldset className="mt-5">
        <legend className={label}>I am joining because</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {ROLES.map((r) => (
            <label key={r} className={`cursor-pointer rounded-full px-4 py-2 font-semibold transition-[transform,background-color,color] duration-150 active:scale-[0.97] ${v.role === r ? "bg-night text-white" : "bg-white text-night hover:bg-tone-2"}`}>
              <input type="radio" name={`${uid}-role`} value={r} checked={v.role === r} onChange={set("role")} className="sr-only" />
              {r}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-5 grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${uid}-name`} className={label}>Your name</label>
          <input {...aria("name")} type="text" autoComplete="name" maxLength={120} value={v.name} onChange={set("name")} className={field} />
          {err("name")}
        </div>
        <div>
          <label htmlFor={`${uid}-email`} className={label}>Email</label>
          <input {...aria("email")} type="email" autoComplete="email" maxLength={254} value={v.email} onChange={set("email")} className={field} />
          {err("email")}
        </div>
        <div>
          <label htmlFor={`${uid}-business`} className={label}>{merchant ? "Business name" : "Organisation"} <span className="font-normal text-slate2">(optional)</span></label>
          <input id={`${uid}-business`} type="text" autoComplete="organization" maxLength={160} value={v.business} onChange={set("business")} className={field} />
        </div>
        <div>
          <label htmlFor={`${uid}-town`} className={label}>Town or city <span className="font-normal text-slate2">(optional)</span></label>
          <input id={`${uid}-town`} type="text" autoComplete="address-level2" maxLength={120} value={v.town} onChange={set("town")} className={field} placeholder="Porac, Pampanga" />
        </div>
        {merchant && (
          <div className="sm:col-span-2">
            <label htmlFor={`${uid}-business_type`} className={label}>What kind of business?</label>
            <select {...aria("business_type")} value={v.business_type} onChange={set("business_type")} className={field}>
              <option value="">Choose one</option>
              {BUSINESS_TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
            {err("business_type")}
          </div>
        )}
        <div className="hidden" aria-hidden="true">
          <label htmlFor={`${uid}-website`}>Website</label>
          <input id={`${uid}-website`} type="text" tabIndex={-1} autoComplete="off" value={v.website} onChange={set("website")} />
        </div>
        <div className="sm:col-span-2">
          <label className="flex items-start gap-3 cursor-pointer">
            <input {...aria("consent")} type="checkbox" checked={v.consent} onChange={set("consent")} className="mt-1 h-5 w-5 shrink-0 accent-sunink" />
            <span>
              Guma One may email me about {appName} and my invitation. I can ask for my details to be deleted at any time.{" "}
              <Link to="/privacy-policy" className="underline decoration-sun underline-offset-4">Privacy policy</Link>
            </span>
          </label>
          {err("consent")}
        </div>
      </div>
      <button type="submit" disabled={state === "saving"} className="mt-6 w-full sm:w-auto inline-flex justify-center items-center gap-2 rounded-full bg-sunink text-white px-8 py-4 font-semibold transition-[transform,background-color] duration-200 hover:bg-night active:scale-[0.97] disabled:opacity-60">
        {state === "saving" ? "Saving your place…" : "Save my place"}
      </button>
      {state === "mailed" && (
        <div role="status" className="mt-6 flex gap-3 rounded-xl bg-white p-4">
          <Mail size={20} className="shrink-0 mt-0.5 text-sunink" />
          <p>
            Your email app should have opened with your sign-up written out. <strong>Your place is saved only when you press send there.</strong> If nothing opened, write to{" "}
            <a href={`mailto:${COMPANY.generalEmail}`} className="font-semibold underline decoration-sun underline-offset-4">{COMPANY.generalEmail}</a>.
          </p>
        </div>
      )}
    </form>
  );
}
