import { siteConfig } from "@/lib/config/site";
import { ButtonLink } from "@/components/ui/ButtonLink";

/**
 * Above-the-fold hero — optimized for a single primary CTA (conversion clarity).
 */
export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-accent/15 via-transparent to-transparent"
      />
      <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
        <p className="text-xs font-medium uppercase tracking-widest text-accent">
          Portfolio sample
        </p>
        <h1 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          Ship fast. Measure everything. Iterate from real sessions.
        </h1>
        <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-foreground/70 sm:text-lg">
          {siteConfig.description}
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <ButtonLink href="/onboarding">Open sample onboarding</ButtonLink>
          <ButtonLink href="/#features" variant="secondary">
            See structure
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
