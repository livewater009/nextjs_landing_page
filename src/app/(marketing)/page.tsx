import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { HeroSection } from "@/components/sections/HeroSection";

/**
 * Landing page — composed from presentational sections for easy A/B swaps later.
 */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeatureGrid />
    </>
  );
}
