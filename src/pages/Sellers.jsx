import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageShell, Section } from "@/components/site/Kit";
import { StatusBadge, SellerButton, SellerPhotoBanner, SellerPhotoTile } from "@/components/site/SellerKit";
import GumaEngine from "@/components/site/GumaEngine";
import Photo from "@/components/home/Photo";
import { productByKey } from "@/lib/company";
import { SELLER_HOME as H, SELLER_TOOLS } from "@/lib/sellers";
import { SELLER_PHOTOS } from "@/lib/photos";

/* The homepage, for merchants: one system from chat to doorstep, the core loop first, then add-ons. Investors: /investors. */

/* Each core tool gets the photo of the job it does, not a generic business image. */
const CORE_PHOTOS = {
  gumakart: SELLER_PHOTOS.packing,
  gumapay: SELLER_PHOTOS.payment,
  bayango: SELLER_PHOTOS.rider,
};

const BUILT_FOR_PHOTOS = [SELLER_PHOTOS.phoneFirst, SELLER_PHOTOS.taglish, SELLER_PHOTOS.stock];

/* A tool card: live tools open their app; the rest go to their seller page or product page. */
function ToolCard({ k, status, photo }) {
  const p = productByKey[k];
  const to = SELLER_TOOLS[k] ? `/sellers/${k}` : `/apps/${k}`;
  const external = p.preview;
  const cardClass =
    "group flex h-full flex-col overflow-hidden rounded-[24px] bg-white ring-1 ring-tone-3 transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-16px_rgba(15,47,81,0.4)]";

  const content = (
    <>
      {photo && (
        <Photo
          src={photo.src}
          alt={photo.alt}
          className="aspect-[16/10]"
          imgClassName="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      )}
      <div className={`flex flex-1 flex-col ${photo ? "p-5 sm:p-6" : "p-6"}`}>
        <div className="flex items-center gap-3">
          <img src={p.icon} alt="" className="size-11 shrink-0 rounded-xl object-contain" />
          <div className="min-w-0 leading-tight">
            <p className="font-semibold text-night">{p.name}</p>
            <p className="t-small font-semibold text-sunink">{p.job}</p>
          </div>
        </div>
        <p className="mt-3 text-slate2">{p.purpose}</p>
        <div className="mt-auto pt-4 flex items-center justify-between gap-2">
          <StatusBadge status={status} />
          {external ? (
            <ArrowUpRight size={18} className="text-slate2 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          ) : (
            <ArrowRight size={18} className="text-slate2 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
          )}
        </div>
      </div>
    </>
  );

  if (external) {
    return (
      <a href={external} target="_blank" rel="noopener" className={cardClass}>
        {content}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }

  return (
    <Link to={to} className={cardClass}>
      {content}
    </Link>
  );
}

export default function Sellers() {
  return (
    <PageShell>
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 pt-12 md:pt-20 pb-16 md:pb-24 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="font-spartan font-bold text-sunink">GUMA OS for sellers</p>
            <h1 className="mt-4 t-display lg:!text-[clamp(2.75rem,1.2rem+3vw,4.25rem)] max-w-[20ch]">{H.headline}</h1>
            <p className="mt-6 t-lead text-slate2 max-w-[56ch]">{H.sub}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <SellerButton href="https://kart.guma.one">Start with Guma Kart, free</SellerButton>
              <SellerButton href="#loop" quiet>See how it works</SellerButton>
            </div>
            <div className="mt-6 flex items-center gap-3">
              <Photo
                src={SELLER_PHOTOS.heroChat.src}
                alt={SELLER_PHOTOS.heroChat.alt}
                eager
                className="h-16 w-24 shrink-0 rounded-2xl ring-1 ring-tone-3"
                imgClassName="object-cover object-[50%_35%]"
              />
              <p className="t-small text-slate2 max-w-[40ch]">
                <span className="block font-semibold text-night">Every order still starts in a chat.</span>
                {H.small.text}
              </p>
            </div>
          </div>
          <div className="w-full max-w-[420px] mx-auto lg:max-w-[440px]">
            <GumaEngine />
          </div>
        </div>
      </section>

      <Section tone="tone" title="Running a small business shouldn't feel like chaos.">
        <SellerPhotoBanner
          className="mt-10"
          photo={SELLER_PHOTOS.market}
          title="A normal day: chats, orders and deliveries, all at once."
          note="One shop, every job."
        />
        <ul className="mt-6 grid md:grid-cols-3 gap-4">
          {H.problems.map(([t, b]) => (
            <li key={t} className="rounded-[24px] bg-white p-6">
              <h3 className="t-lead font-semibold">{t}</h3>
              <p className="mt-2 text-slate2">{b}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="loop" title="Start here: sell, get paid, deliver." lead="The core loop takes an order from a chat to the customer's door.">
        <ul className="mt-10 grid md:grid-cols-3 gap-4">
          {H.core.map(([k, s]) => <li key={k}><ToolCard k={k} status={s} photo={CORE_PHOTOS[k]} /></li>)}
        </ul>
      </Section>

      <Section tone="tone" title="Add as you grow." lead="More of the business on one system, when you are ready.">
        <div className="-mx-6 mt-10 flex snap-x gap-3 overflow-x-auto px-6 pb-2 no-scrollbar sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 sm:pb-0">
          <SellerPhotoTile className="w-[168px] shrink-0 snap-start sm:w-auto" photo={SELLER_PHOTOS.print} label="Packaging" />
          <SellerPhotoTile className="w-[168px] shrink-0 snap-start sm:w-auto" photo={SELLER_PHOTOS.counter} label="Counter" />
          <SellerPhotoTile className="w-[168px] shrink-0 snap-start sm:w-auto" photo={SELLER_PHOTOS.ads} label="Promos" />
        </div>
        <ul className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {H.addons.map(([k, s]) => <li key={k}><ToolCard k={k} status={s} /></li>)}
        </ul>
      </Section>

      <Section title="Before, and with GUMA OS.">
        <div className="mt-10 grid items-start gap-4 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.45fr)]">
          <figure className="overflow-hidden rounded-[24px] bg-white ring-1 ring-tone-3">
            <Photo
              src={SELLER_PHOTOS.fulfilment.src}
              alt={SELLER_PHOTOS.fulfilment.alt}
              className="aspect-[16/9] lg:aspect-square"
              imgClassName="object-cover object-[62%_45%]"
            />
            <figcaption className="p-5">
              <p className="font-semibold text-night">One order. One record.</p>
              <p className="mt-1 t-small text-slate2">Packed once, tracked in one place.</p>
            </figcaption>
          </figure>
          <div className="overflow-hidden rounded-[24px] bg-white ring-1 ring-tone-3">
            <div className="hidden md:grid grid-cols-[1fr_1.2fr_1.6fr] gap-4 px-6 py-3 bg-tone-2 t-small font-bold text-night">
              <span>Job</span><span>Before</span><span>With GUMA OS</span>
            </div>
            <ul>
              {H.compare.map(([job, before, after, status]) => (
                <li key={job} className="grid md:grid-cols-[1fr_1.2fr_1.6fr] gap-1 md:gap-4 px-6 py-4 even:bg-tone">
                  <span className="font-semibold">{job}</span>
                  <span className="text-slate2">{before}</span>
                  <span className="flex flex-wrap items-center gap-2">{after} <StatusBadge status={status} /></span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="tone" title="Built for how you actually sell.">
        <ul className="mt-10 grid md:grid-cols-3 gap-4">
          {H.builtFor.map(([t, b], index) => {
            const photo = BUILT_FOR_PHOTOS[index];
            return (
              <li key={t} className="overflow-hidden rounded-[24px] bg-white ring-1 ring-tone-3">
                <Photo src={photo.src} alt={photo.alt} className="aspect-[16/10]" imgClassName="object-cover" />
                <div className="p-6">
                  <h3 className="t-lead font-semibold">{t}</h3>
                  <p className="mt-2 text-slate2">{b}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </Section>

      <section className="bg-white px-3 md:px-5 pb-3 md:pb-5">
        <div className="bg-night text-white rounded-[28px] overflow-hidden">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-[1.15fr_0.85fr]">
            <div className="px-6 md:px-10 py-14 md:py-20">
              <h2 className="t-head max-w-[20ch]">Ready for your next payday rush?</h2>
              <p className="mt-4 text-haze">Questions? Write to <a href="mailto:info@sggwebs.com" className="underline underline-offset-4">info@sggwebs.com</a>.</p>
              <div className="mt-8">
                <SellerButton href="https://kart.guma.one" onDark>Start with Guma Kart, free</SellerButton>
              </div>
            </div>
            <div className="relative min-h-[260px] lg:min-h-[340px]">
              <div className="absolute inset-0">
                <Photo
                  src={SELLER_PHOTOS.closing.src}
                  alt={SELLER_PHOTOS.closing.alt}
                  className="h-full w-full"
                  imgClassName="object-cover object-[55%_45%]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-b from-night via-night/5 to-night/40 lg:bg-gradient-to-l lg:from-night lg:via-night/15 lg:to-transparent"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
