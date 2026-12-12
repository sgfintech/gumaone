import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BadgeCheck, MapPin, MessagesSquare } from "lucide-react";

const SIGNUP = "/signup?entry=guma-commerce";

const PROOFS = [
  {
    title: "Taglish & social-first workflow",
    body: "Built around how Filipino buyers actually order — Facebook Page DMs, screenshots, voice notes and landmarks.",
    Icon: MessagesSquare,
    tone: "bg-[#EAF4E5] text-[#3D7A12]",
  },
  {
    title: "PSGC-verified waybills",
    body: "Standardized Province, City/Municipality and Barangay selection eliminates rider return-to-sender errors.",
    Icon: MapPin,
    tone: "bg-[#E2F1F8] text-[#1E6E91]",
  },
  {
    title: "Start free, expand by module",
    body: "No upfront storefront setup. Launch with Guma Commerce, then activate Guma Kart, GumaPay or GumaPrint as volume grows.",
    Icon: BadgeCheck,
    tone: "bg-[#FFF0D5] text-[#8B5A18]",
  },
];

export default function MsmeProofStrip() {
  return (
    <section data-testid="proof-section" className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-sunink">Built for the Philippines</p>
            <h2 className="mt-3 t-head">Built for Philippine MSME realities.</h2>
          </div>
          <Link
            to={SIGNUP}
            className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-night/15 px-5 py-3 text-[13px] font-semibold text-night transition-colors hover:bg-tone"
          >
            Create your free account
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {PROOFS.map(({ title, body, Icon, tone }) => (
            <article key={title} data-testid="proof-card" className="rounded-[24px] bg-tone p-6 ring-1 ring-tone-3">
              <span className={`grid size-11 place-items-center rounded-2xl ${tone}`}>
                <Icon size={20} aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-[18px] font-semibold text-night">{title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-slate2">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
