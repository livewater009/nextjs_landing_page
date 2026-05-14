/**
 * Feature cards with iconography — each block is scannable in ~2 seconds.
 */
const features = [
  {
    title: "App Router + route groups",
    body: "`(marketing)` keeps landing chrome separate from funnel routes like `/onboarding`.",
    icon: "layers",
  },
  {
    title: "Typed funnel state",
    body: "Client wizard uses narrow TypeScript unions for medications and step ids.",
    icon: "brackets",
  },
  {
    title: "Analytics-ready",
    body: "`src/lib/analytics.ts` centralizes event names for PostHog-style capture.",
    icon: "chart",
  },
  {
    title: "Single source of copy",
    body: "`src/lib/config/site.ts` feeds nav, footer, and metadata to avoid drift.",
    icon: "config",
  },
] as const;

function FeatureIcon({ name }: { name: (typeof features)[number]["icon"] }) {
  const common = "h-5 w-5 text-accent";
  switch (name) {
    case "layers":
      return (
        <svg className={common} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6.429 9.75 2.25 12l4.179 2.25m0-4.5 5.571 3 5.571-3m-11.142 0L2.25 12m4.179 2.25L12 17.25l5.571-3m-11.142 0L12 22.5l9-4.875V6.375L12 1.5l-9 4.875V12L12 17.25z" />
        </svg>
      );
    case "brackets":
      return (
        <svg className={common} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" />
        </svg>
      );
    case "chart":
      return (
        <svg className={common} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v4.125c0 .621-.504 1.125-1.125 1.125H4.125A1.125 1.125 0 0 1 3 17.25v-4.125Zm6 0c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v7.125c0 .621-.504 1.125-1.125 1.125h-2.25A1.125 1.125 0 0 1 9 20.25v-7.125Zm6-4.5c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625Z" />
        </svg>
      );
    case "config":
      return (
        <svg className={common} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.24-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.991l-1.004-.828a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281Z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
        </svg>
      );
    default:
      return null;
  }
}

export function FeatureGrid() {
  return (
    <section
      id="features"
      className="scroll-mt-24 border-t border-border bg-surface-muted/50 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Architecture
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            What this repo demonstrates
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Comments in code call out where PostHog, Sentry, Drizzle, or Resend would plug in on a
            production health stack.
          </p>
        </div>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:gap-6">
          {features.map((f) => (
            <li key={f.title}>
              <article className="group relative flex h-full flex-col rounded-2xl border border-border bg-surface p-6 shadow-sm transition duration-300 ease-out hover:-translate-y-0.5 hover:border-accent/25 hover:shadow-md lg:p-8">
                <div
                  className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-accent-subtle text-accent ring-1 ring-inset ring-accent/10 transition group-hover:ring-accent/20"
                  aria-hidden
                >
                  <FeatureIcon name={f.icon} />
                </div>
                <h3 className="text-lg font-semibold tracking-tight text-foreground">{f.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
                <span className="mt-6 inline-flex text-xs font-semibold text-accent opacity-0 transition group-hover:opacity-100">
                  Review in repo →
                </span>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
