import React, { lazy, Suspense } from "react";
import { PageShell } from "@/components/site/Kit";
import HeroCarousel from "@/components/site/home/HeroCarousel";

const BelowFold = lazy(() => import("@/components/site/home/BelowFold"));

/*
  Merchant homepage.

  The page sells one outcome: from a chat to a customer's doorstep. The four-slide hero
  defaults to the flow, then the page explains the chaos, the flow, the tools, customer
  ownership and growth before the final call to action.
*/

export default function Sellers() {
  return (
    <PageShell>
      <HeroCarousel />
      <Suspense fallback={<div className="min-h-[70vh] bg-white" aria-hidden="true" />}>
        <BelowFold />
      </Suspense>
    </PageShell>
  );
}
