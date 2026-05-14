/**
 * Lightweight analytics facade.
 *
 * In production you would initialize PostHog (or Mixpanel/Amplitude) once in a
 * client provider and call `posthog.capture()` here. This file keeps event names
 * typed and gives you a single place to stub in tests.
 *
 * @see https://posthog.com/docs/libraries/next-js
 */

/** Funnel-related events — mirror your PostHog taxonomy in one enum-like object. */
export const AnalyticsEvents = {
  FUNNEL_STARTED: "onboarding_funnel_started",
  FUNNEL_STEP_VIEWED: "onboarding_step_viewed",
  FUNNEL_STEP_COMPLETED: "onboarding_step_completed",
  FUNNEL_ABANDONED: "onboarding_funnel_abandoned",
  CTA_CLICKED: "cta_clicked",
} as const;

export type AnalyticsEventName =
  (typeof AnalyticsEvents)[keyof typeof AnalyticsEvents];

export type AnalyticsProperties = Record<string, string | number | boolean>;

/**
 * Fire-and-forget event capture. Safe to call from Client Components.
 *
 * Replace the body with `posthog.capture(name, props)` once the SDK is wired.
 */
export function trackEvent(
  name: AnalyticsEventName,
  properties?: AnalyticsProperties,
): void {
  if (process.env.NODE_ENV === "development") {
    console.debug(`[analytics] ${name}`, properties ?? {});
  }
}
