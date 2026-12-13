import React, { useId, useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Mail } from "lucide-react";
import { base44 } from "@/tl/api/base44Client";
import { appParams } from "@/tl/lib/app-params";
import { COMPANY } from "@/tl/lib/company";
import { track } from "@/tl/lib/track";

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

/* Visible labels stay Taglish; the stored values above stay stable for the InvestorLead entity. */
const INVESTOR_TYPE_LABELS = {
  "Angel investor": "Angel investor",
  "Pre-seed or seed fund": "Pre-seed o seed fund",
  "Strategic investor": "Strategic investor",
  "Corporate partner": "Corporate partner",
  "Potential advisor": "Posibleng advisor",
  Other: "Iba pa",
};
const INTEREST_LABELS = {
  "The investor brief": "Ang investor brief",
  "An introductory call": "Isang introductory call",
  "A partnership discussion": "Usapan tungkol sa partnership",
  "To offer advice or support": "Para mag-alok ng advice o support",
};

const EMPTY = { name: "", email: "", organization: "", investor_type: "", interest: "", message: "", consent: false, website: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = "Pakilagay ang pangalan mo.";
  if (!EMAIL_RE.test(v.email.trim())) e.email = "Pakilagay ang tamang email address.";
  if (!v.investor_type) e.investor_type = "Pumili ng pinakaangkop sa iyo.";
  if (!v.interest) e.interest = "Piliin ang gusto mo.";
  if (!v.consent) e.consent = "Kumpirmahin lang na puwede kaming mag-message tungkol sa inquiry mo.";
  return e;
}

function mailtoFor(v) {
  const lines = [
    `Pangalan: ${v.name}`,
    `Email: ${v.email}`,
    `Organisasyon: ${v.organization || "-"}`,
    `Ako ay: ${v.investor_type}`,
    `Gusto ko: ${v.interest}`,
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
        <h3 className="mt-4 t-lead font-semibold">Salamat. Natanggap na ang inquiry mo.</h3>
        <p className="mt-2 text-slate2">Binabasa ng founder ang bawat investor inquiry at sasagot sa email, karaniwang ilang business day.</p>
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
          <label htmlFor={`${uid}-name`} className={label}>Buong pangalan</label>
          <input {...aria("name")} type="text" autoComplete="name" maxLength={120} value={v.name} onChange={set("name")} className={field} />
          {err("name")}
        </div>
        <div>
          <label htmlFor={`${uid}-email`} className={label}>Email</label>
          <input {...aria("email")} type="email" autoComplete="email" maxLength={254} value={v.email} onChange={set("email")} className={field} />
          {err("email")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${uid}-organization`} className={label}>Organisasyon o fund <span className="font-normal text-slate2">(opsyonal)</span></label>
          <input {...aria("organization")} type="text" autoComplete="organization" maxLength={160} value={v.organization} onChange={set("organization")} className={field} />
        </div>
        <div>
          <label htmlFor={`${uid}-investor_type`} className={label}>Ako ay</label>
          <select {...aria("investor_type")} value={v.investor_type} onChange={set("investor_type")} className={field}>
            <option value="">Pumili ng isa</option>
            {INVESTOR_TYPES.map((t) => <option key={t} value={t}>{INVESTOR_TYPE_LABELS[t] || t}</option>)}
          </select>
          {err("investor_type")}
        </div>
        <div>
          <label htmlFor={`${uid}-interest`} className={label}>Gusto ko</label>
          <select {...aria("interest")} value={v.interest} onChange={set("interest")} className={field}>
            <option value="">Pumili ng isa</option>
            {INTERESTS.map((t) => <option key={t} value={t}>{INTEREST_LABELS[t] || t}</option>)}
          </select>
          {err("interest")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${uid}-message`} className={label}>Mensahe <span className="font-normal text-slate2">(opsyonal)</span></label>
          <textarea id={`${uid}-message`} rows={4} maxLength={2000} value={v.message} onChange={set("message")} className={`${field} !h-auto min-h-[112px]`} placeholder="Ano ang gusto mong malaman?" />
        </div>
        <div className="hidden" aria-hidden="true">
          <label htmlFor={`${uid}-website`}>Website</label>
          <input id={`${uid}-website`} type="text" tabIndex={-1} autoComplete="off" value={v.website} onChange={set("website")} />
        </div>
        <div className="sm:col-span-2">
          <label className="flex items-start gap-3 cursor-pointer">
            <input {...aria("consent")} type="checkbox" checked={v.consent} onChange={set("consent")} className="mt-1 h-5 w-5 shrink-0 accent-sunink" />
            <span className="text-night">
              Puwedeng gamitin ng Guma One ang mga detalyeng ito para sagutin ang inquiry na ito at para ipadala ang investor updates na hihilingin ko. Puwede kong ipatanggal ang mga ito anumang oras.{" "}
              <Link to="/privacy-policy" className="underline decoration-sun underline-offset-4">Privacy policy</Link>
            </span>
          </label>
          {err("consent")}
        </div>
      </div>
      <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
        <button type="submit" disabled={state === "saving"} className="inline-flex items-center gap-2 rounded-full bg-sunink text-white px-7 py-4 font-semibold transition-[transform,background-color] duration-200 hover:bg-night hover:-translate-y-0.5 active:scale-[0.97] disabled:opacity-60">
          {state === "saving" ? "Ipinapadala…" : "Ipadala ang inquiry"}
        </button>
        <p className="t-small text-slate2">Huwag maglagay ng confidential o financial na detalye sa form na ito.</p>
      </div>
      {state === "mailed" && (
        <div role="status" className="mt-6 flex gap-3 rounded-xl bg-tone p-4 text-night">
          <Mail size={20} className="shrink-0 mt-0.5 text-sunink" />
          <p>
            Dapat bumukas na ang email app mo, may nakasulat nang inquiry. <strong>Kapag pinindot mo ang send doon lang ito makakarating sa amin.</strong> Kung walang bumukas, mag-email sa{" "}
            <a href={`mailto:${COMPANY.investorEmail}`} className="font-semibold underline decoration-sun underline-offset-4">{COMPANY.investorEmail}</a>.
          </p>
        </div>
      )}
    </form>
  );
}
