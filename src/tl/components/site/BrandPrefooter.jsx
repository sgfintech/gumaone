import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SeaMap from "@/tl/components/home/SeaMap";

/*
  The brand finale before the footer.

  Southeast Asia is drawn as a field of small businesses: every star is a shop. The copy is
  the invitation, then the GUMA OS wordmark fills the green band edge to edge. This is the
  current GUMA OS identity, not the old GUMA ONE wordmark.
*/

const START_URL = "https://kart.guma.one";

export default function BrandPrefooter() {
  return (
    <div>
      <section data-testid="final-cta" className="relative overflow-hidden bg-night text-white">
        <div className="absolute inset-0 lg:left-[30%] opacity-90 lg:opacity-100">
          <SeaMap />
        </div>
        <div
          className="absolute inset-0 bg-night/55 lg:bg-transparent lg:bg-gradient-to-r lg:from-night lg:via-night/40 lg:to-transparent pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-32 lg:min-h-[600px] flex flex-col justify-center">
          <p className="font-spartan font-bold text-[#D9F0B8]">GUMA OS para sa mga seller</p>
          <h2 className="mt-4 font-spartan font-bold tracking-[-0.025em] leading-[1.02] text-[clamp(2.5rem,1.4rem+3.6vw,4.5rem)] max-w-[14ch]">
            Sumali sa loop.
          </h2>
          <p className="mt-5 text-haze max-w-[48ch]">
            Isang konektadong ecosystem para sa maliliit na negosyo sa Pilipinas. Bawat sale, bayad,
            delivery at customer, nasa isang lugar. Sa iyo pa rin ang list mo.
          </p>
          <p className="mt-6 t-small text-haze/90 max-w-[42ch] flex items-center gap-2">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-sun-2 shrink-0" aria-hidden="true" />
            Libreng simulan · Walang sorpresang bayad · Para sa paraan ng pagbebenta mo
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={START_URL}
              target="_blank"
              rel="noopener"
              className="group inline-flex items-center gap-2 rounded-full bg-sun px-6 py-3.5 font-semibold text-night transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-white active:scale-[0.97]"
            >
              Simulan sa GumaKart nang libre
              <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <Link
              to="/ecosystem"
              className="inline-flex items-center gap-2 rounded-full ring-1 ring-white/30 px-6 py-3.5 font-semibold transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-white/10 active:scale-[0.97]"
            >
              Kausapin kami tungkol sa buong OS
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#0F5E48] text-white">
        <div className="max-w-7xl mx-auto px-6 pt-16 md:pt-24 pb-24 md:pb-20">
          <img
            src="/logos/guma-os-wordmark-dark.svg"
            alt="GUMA OS"
            className="block w-full h-auto select-none"
            draggable={false}
          />
          <p className="mt-6 md:mt-8 font-spartan font-bold tracking-[-0.01em] text-[clamp(1.25rem,0.9rem+1.4vw,2rem)] leading-tight max-w-[60ch]">
            <span className="text-white/70">Ang operating system para sa buong negosyo:</span>{" "}
            <span className="text-white">Lahat sa isa.</span>{" "}
            <span className="text-[#D9F0B8]">AI-powered.</span>{" "}
            <span className="text-white">Tao ang nangunguna.</span>
          </p>
        </div>
      </section>
    </div>
  );
}
