import React from "react";
import { PageShell } from "@/components/site/Kit";
import HeroNarrativeCarousel from "@/components/marketing/HeroNarrativeCarousel";
import GumaOsEcosystemSection from "@/components/marketing/GumaOsEcosystemSection";
import MsmeProofStrip from "@/components/marketing/MsmeProofStrip";
import FinalConversionBanner from "@/components/marketing/FinalConversionBanner";

/*
  Guma OS homepage.

  The first screen is the conversation-to-doorstep story told in four chapters.
  Below it: how Guma Commerce opens into the rest of the OS, the Philippine MSME
  proof points, and the final conversion banner.
*/

export default function Sellers() {
  return (
    <PageShell>
      <HeroNarrativeCarousel />
      <GumaOsEcosystemSection />
      <MsmeProofStrip />
      <FinalConversionBanner />
    </PageShell>
  );
}
