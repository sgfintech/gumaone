import { ArrowRight, BadgeCheck } from "lucide-react";

export default function LaunchProofSection() {
  return (
    <section className="relative overflow-hidden bg-[#064E3B] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage: "radial-gradient(#A7F3D0 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-6 py-20 md:py-24">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div>
            <p className="font-spartan text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-200">
              Built by operators
            </p>
            <h2 className="mt-4 max-w-[17ch] font-spartan text-[clamp(2rem,1.3rem+2vw,3.2rem)] font-bold leading-[1.05] tracking-[-0.02em]">
              Built by someone who ran the store, not just the software.
            </h2>
            <p className="mt-5 max-w-[52ch] text-emerald-50/80">
              GUMA OS is built in Pampanga by Sam G. Gumata and SGG IT Services. Before GUMA, Sam ran a print shop
              that sold through Facebook for 12 years—the same chat-first, GCash-first workflow this system is
              designed for.
            </p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-emerald-50">
              <BadgeCheck className="h-3.5 w-3.5 text-emerald-300" />
              SGG IT Services · DTI Reg. No. 4217383
            </p>
          </div>

          <div className="rounded-[24px] border border-white/15 bg-white/[0.07] p-6 backdrop-blur sm:p-8">
            <p className="font-spartan text-[11px] font-bold uppercase tracking-[0.18em] text-amber-300">
              Founding sellers
            </p>
            <h3 className="mt-3 text-2xl font-bold leading-tight">Let’s build the first proof together.</h3>
            <p className="mt-3 text-sm leading-relaxed text-emerald-50/80">
              We’re onboarding a small founding cohort before public launch. You get hands-on GumaKart setup and
              direct access to the team. We get honest feedback—and, only with your permission, your results.
            </p>
            <a
              href="mailto:info@sggwebs.com?subject=Founding%20seller%20cohort"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-amber-300 px-5 py-3 text-sm font-bold text-[#064E3B] transition-transform hover:-translate-y-0.5 hover:bg-amber-200 active:scale-[0.97]"
            >
              Join the founding cohort
              <ArrowRight className="h-4 w-4" />
            </a>
            <p className="mt-3 text-[11px] text-emerald-100/60">
              No fee. No obligation. Just a working store and a real conversation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
