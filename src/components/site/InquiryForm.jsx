import React, { useId, useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Mail } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { appParams } from "@/lib/app-params";
import { COMPANY } from "@/lib/company";
import { track } from "@/lib/track";

/*
  Investor and partner inquiry form.

  Storage: when the site is connected to its Base44 backend (VITE_BASE44_APP_ID set at
  build time and the InvestorLead entity deployed), a submission is saved there, readable
  by admins only. When it is not connected, nothing is stored: the form opens the
  visitor's email app with the inquiry written out, and says so plainly. It never shows
  "received" for a message that was not stored or sent.
*/
export const INVESTOR_TYPES = ["Angel investor", "Pre-seed or seed fund", "Strategic investor", "Corporate partner", "Potential advisor", "Other"];
export const INTERESTS = ["The investor brief", "An introductory call", "A partnership discussion", "To offer advice or support"];

const EMPTY = { name: "", email: "", organization: "", investor_type: "", interest: "", message: "", consent: false, website: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = "Please enter your name.";
  if (!EMAIL_RE.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (!v.investor_type) e.investor_type = "Please choose the option that fits you best.";
  if (!v.interest) e.interest = "Please choose what you would like.";
  if (!v.consent) e.consent = "Please confirm we may contact you about your inquiry.";
  return e;
}

function mailtoFor(v) {
  const lines = [
    `Name: ${v.name}`,
    `Email: ${v.email}`,
    `Organisation: ${v.organization || "-"}`,
    `I am: ${v.investor_type}`,
    `I would like: ${v.interest}`,
    "",
    v.message || "",
  ];
  const subject = `Guma One investor inquiry: ${v.interest}`;
  return `mailto:${COMPANY.investorEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}

export default function InquiryForm({ defaultType = "", defaultInterest = "", source = "investors" }) {
  const uid = useId();
  const [v, setV] = useState({ ...EMPTY, investor_type: defaultType, interest: defaultInterest });
  const [errors, setErrors] = useState({});
  const [state, setState] = useState("idle"); // idle | saving | saved | mailed
  const set = (k) => (e) => setV({ ...v, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (v.website) return; // honeypot: bots fill hidden fields
    const errs = validate(v);
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`${uid}-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setState("saving");
    const record = {
      name: v.name.trim(),
      email: v.email.trim(),
      organization: v.organization.trim(),
      investor_type: v.investor_type,
      interest: v.interest,
      message: v.message.trim(),
      consent: true,
      source_page: source,
    };
    if (appParams.appId && base44.entities?.InvestorLead) {
      try {
        await base44.entities.InvestorLead.create(record);
        setState("saved");
        track("investor_inquiry_saved", { type: v.investor_type, interest: v.interest });
        return;
      } catch {
        /* fall through to email so the inquiry is never lost silently */
      }
    }
    window.location.href = mailtoFor(record);
    setState("mailed");
    track("investor_inquiry_mailto", { type: v.investor_type, interest: v.interest });
  };

  if (state === "saved") {
    return (
      <div role="status" className="rounded-[24px] bg-white p-8 text-night">
        <CheckCircle2 className="text-leaf" size={32} />
        <h3 className="mt-4 t-lead font-semibold">Thank you. Your inquiry has been received.</h3>
        <p className="mt-2 text-slate2">The founder reads every investor inquiry and will reply by email, normally within a few business days.</p>
      </div>
    );
  }

  const field = "mt-2 w-full rounded-xl bg-white px-4 py-3 text-night ring-1 ring-tone-3 placeholder:text-slate2/70 focus:outline-none focus:ring-2 focus:ring-sunink";
  const label = "block font-semibold text-night";
  const err = (k) => errors[k] && <p id={`${uid}-${k}-err`} className="mt-1.5 t-small font-semibold text-[#B42318]">{errors[k]}</p>;
  const aria = (k) => ({ id: `${uid}-${k}`, "aria-invalid": !!errors[k] || undefined, "aria-describedby": errors[k] ? `${uid}-${k}-err` : undefined });

  return (
    <form onSubmit={submit} noValidate className="rounded-[24px] bg-white p-6 sm:p-8 text-night">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor={`${uid}-name`} className={label}>Full name</label>
          <input {...aria("name")} type="text" autoComplete="name" maxLength={120} value={v.name} onChange={set("name")} className={field} />
          {err("name")}
        </div>
        <div>
          <label htmlFor={`${uid}-email`} className={label}>Email</label>
          <input {...aria("email")} type="email" autoComplete="email" maxLength={254} value={v.email} onChange={set("email")} className={field} />
          {err("email")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${uid}-organization`} className={label}>Organisation or fund <span className="font-normal text-slate2">(optional)</span></label>
          <input {...aria("organization")} type="text" autoComplete="organization" maxLength={160} value={v.organization} onChange={set("organization")} className={field} />
        </div>
        <div>
          <label htmlFor={`${uid}-investor_type`} className={label}>I am</label>
          <select {...aria("investor_type")} value={v.investor_type} onChange={set("investor_type")} className={field}>
            <option value="">Choose one</option>
            {INVESTOR_TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
          {err("investor_type")}
        </div>
        <div>
          <label htmlFor={`${uid}-interest`} className={label}>I would like</label>
          <select {...aria("interest")} value={v.interest} onChange={set("interest")} className={field}>
            <option value="">Choose one</option>
            {INTERESTS.map((t) => <option key={t}>{t}</option>)}
          </select>
          {err("interest")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${uid}-message`} className={label}>Message <span className="font-normal text-slate2">(optional)</span></label>
          <textarea id={`${uid}-message`} rows={4} maxLength={2000} value={v.message} onChange={set("message")} className={`${field} !h-auto min-h-[112px]`} placeholder="What would you like to know?" />
        </div>
        <div className="hidden" aria-hidden="true">
          <label htmlFor={`${uid}-website`}>Website</label>
          <input id={`${uid}-website`} type="text" tabIndex={-1} autoComplete="off" value={v.website} onChange={set("website")} />
        </div>
        <div className="sm:col-span-2">
          <label className="flex items-start gap-3 cursor-pointer">
            <input {...aria("consent")} type="checkbox" checked={v.consent} onChange={set("consent")} className="mt-1 h-5 w-5 shrink-0 accent-sunink" />
            <span className="text-night">
              Guma One may use these details to reply to this inquiry and to send investor updates I ask for. I can ask for them to be deleted at any time.{" "}
              <Link to="/privacy-policy" className="underline decoration-sun underline-offset-4">Privacy policy</Link>
            </span>
          </label>
          {err("consent")}
        </div>
      </div>
      <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
        <button type="submit" disabled={state === "saving"} className="inline-flex items-center gap-2 rounded-full bg-sunink text-white px-7 py-4 font-semibold transition-[transform,background-color] duration-200 hover:bg-night hover:-translate-y-0.5 active:scale-[0.98] disabled:opacity-60">
          {state === "saving" ? "Sending…" : "Send inquiry"}
        </button>
        <p className="t-small text-slate2">Please do not include confidential or financial details in this form.</p>
      </div>
      {state === "mailed" && (
        <div role="status" className="mt-6 flex gap-3 rounded-xl bg-tone p-4 text-night">
          <Mail size={20} className="shrink-0 mt-0.5 text-sunink" />
          <p>
            Your email app should have opened with the inquiry written out. <strong>It reaches us only when you press send there.</strong> If nothing opened, write to{" "}
            <a href={`mailto:${COMPANY.investorEmail}`} className="font-semibold underline decoration-sun underline-offset-4">{COMPANY.investorEmail}</a>.
          </p>
        </div>
      )}
    </form>
  );
}
