/**
 * Lightweight “feature” grid — maps to folders you can walk a reviewer through.
 */
const features = [
  {
    title: "App Router + route groups",
    body: "`(marketing)` keeps landing chrome separate from funnel routes like `/onboarding`.",
  },
  {
    title: "Typed funnel state",
    body: "Client wizard uses narrow TypeScript unions for medications and step ids.",
  },
  {
    title: "Analytics-ready",
    body: "`src/lib/analytics.ts` centralizes event names for PostHog-style capture.",
  },
  {
    title: "Single source of copy",
    body: "`src/lib/config/site.ts` feeds nav, footer, and metadata to avoid drift.",
  },
] as const;

export function FeatureGrid() {
  return (
    <section id="features" className="scroll-mt-20 border-t border-foreground/10 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          What this repo demonstrates
        </h2>
        <p className="mt-3 max-w-2xl text-foreground/65">
          Comments call out where PostHog, Sentry, Drizzle, or Resend would plug in on a
          production health stack.
        </p>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2">
          {features.map((f) => (
            <li
              key={f.title}
              className="rounded-2xl border border-foreground/10 bg-foreground/[0.02] p-6"
            >
              <h3 className="font-medium text-foreground">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/65">{f.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
