import type { Metadata } from "next";
import { OnboardingWizard } from "@/components/onboarding/OnboardingWizard";
import { siteConfig } from "@/lib/config/site";

export const metadata: Metadata = {
  title: `Sample funnel · ${siteConfig.name}`,
  description:
    "Three-step demo wizard with typed state and analytics hooks — template for longer GLP-1 onboarding flows.",
};

export default function OnboardingPage() {
  return <OnboardingWizard />;
}
