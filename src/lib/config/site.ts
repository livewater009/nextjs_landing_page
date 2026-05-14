/**
 * Product copy and navigation in one place.
 *
 * Keeping strings here avoids drift between the landing page, `<meta>` tags, and
 * future email templates. For a production app, split "marketing" vs "product"
 * modules if the surface area grows.
 */
export const siteConfig = {
  name: "MedStack Guide",
  tagline:
    "A demo landing + funnel for GLP-1 users checking supplement interactions.",
  /** Used in `<meta name="description">` and Open Graph fallbacks. */
  description:
    "Portfolio sample: Next.js App Router, Tailwind, typed funnel state, and analytics hooks ready for PostHog.",
  links: {
    /** Replace with your production URL for absolute OG images and emails. */
    origin: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  },
} as const;

/**
 * Primary navigation — single array so the header/footer stay aligned.
 */
export const mainNav = [
  { label: "Product", href: "/#features" },
  { label: "Sample funnel", href: "/onboarding" },
] as const;
