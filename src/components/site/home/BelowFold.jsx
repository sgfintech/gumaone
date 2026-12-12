import { ChaosSection, FlowSection, ProductsSection, OwnershipSection, GrowthSection } from "./HomeSections";
import BrandPrefooter from "@/components/site/BrandPrefooter";

/*
  Everything below the hero loads after the first paint. The hero is the LCP and the only
  content a visitor needs to understand the offer; the rest arrives as one deferred chunk.
*/
export default function BelowFold() {
  return (
    <>
      <ChaosSection />
      <FlowSection />
      <ProductsSection />
      <OwnershipSection />
      <GrowthSection />
      <BrandPrefooter />
    </>
  );
}
