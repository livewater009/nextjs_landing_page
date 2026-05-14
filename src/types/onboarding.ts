/**
 * Domain types for the sample onboarding wizard.
 *
 * Narrow string unions document allowed values for UI + analytics payloads.
 */
export type Glp1Medication =
  | "ozempic"
  | "wegovy"
  | "mounjaro"
  | "zepbound"
  | "other";

export type OnboardingStepId = "medication" | "supplement" | "summary";
