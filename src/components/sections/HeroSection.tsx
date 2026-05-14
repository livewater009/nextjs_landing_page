import { siteConfig } from "@/lib/config/site";
import { ButtonLink } from "@/components/ui/ButtonLink";

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M13.5 4.5L6.5 11.5L3 8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const trustItems = [
  "App Router & strict TypeScript",
  "Analytics event taxonomy stub",
  "Production-style route groups",
] as const;

/**
 * Hero — strong typographic hierarchy, restrained decoration, one primary CTA.
 */
export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden">
      {/* Layered background: soft wash + fine grid + vignette */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_-30%,var(--accent-subtle),transparent_55%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:56px_56px] opacity-[0.45] [mask-image:radial-gradient(ellipse_85%_70%_at_50%_0%,black_20%,transparent_75%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-14 sm:px-6 sm:pb-28 sm:pt-20 lg:px-8 lg:pb-32 lg:pt-24">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/90 px-3 py-1.5 text-xs font-semibold text-muted-foreground shadow-sm ring-1 ring-black/[0.03] backdrop-blur-sm dark:bg-surface/80 dark:ring-white/[0.06]">
            <span className="h-2 w-2 shrink-0 rounded-full bg-accent shadow-[0_0_0_3px_var(--accent-subtle)]" />
            Portfolio sample · health-tech style landing
          </div>

          <h1 className="mt-8 text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl sm:leading-[1.08] lg:text-6xl lg:leading-[1.06]">
            Ship fast. Measure everything.{" "}
            <span className="bg-gradient-to-r from-accent to-teal-600 bg-clip-text text-transparent dark:to-teal-300">
              Iterate from real sessions.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl sm:leading-relaxed">
            {siteConfig.description}
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
            <ButtonLink href="/onboarding" size="lg">
              Open sample onboarding
            </ButtonLink>
            <ButtonLink href="/#features" variant="secondary" size="lg">
              Explore structure
            </ButtonLink>
          </div>

          <ul className="mt-12 flex flex-col gap-3 sm:mt-14 sm:flex-row sm:flex-wrap sm:gap-x-10 sm:gap-y-3">
            {trustItems.map((label) => (
              <li
                key={label}
                className="flex items-center gap-2.5 text-sm font-medium text-muted-foreground"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-subtle text-accent">
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>

        {/* Secondary visual anchor — stat-style cards (decorative, no fake metrics) */}
        <div className="mt-16 grid gap-4 sm:mt-20 sm:grid-cols-3 lg:mt-24">
          {[
            { label: "Stack", value: "Next.js 15" },
            { label: "Styling", value: "Tailwind v4" },
            { label: "Focus", value: "Funnel + analytics" },
          ].map((card) => (
            <div
              key={card.label}
              className="rounded-2xl border border-border bg-surface/80 p-5 shadow-sm ring-1 ring-black/[0.02] backdrop-blur-sm dark:bg-surface/60 dark:ring-white/[0.04]"
            >
              <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                {card.label}
              </p>
              <p className="mt-2 text-lg font-semibold tracking-tight text-foreground">{card.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
