import Link from "next/link";
import { mainNav, siteConfig } from "@/lib/config/site";
import { ButtonLink } from "@/components/ui/ButtonLink";

/** Footer: brand, navigation, and CTA aligned to common SaaS marketing patterns. */
export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <span
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-sm font-bold text-accent-foreground shadow-sm ring-1 ring-black/5 dark:ring-white/10"
                aria-hidden
              >
                M
              </span>
              <span className="text-[15px] font-semibold tracking-tight">{siteConfig.name}</span>
            </div>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-muted-foreground">
              {siteConfig.tagline}
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:items-end lg:col-span-3 lg:items-start">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Navigate
            </p>
            <ul className="flex flex-col gap-2.5 text-sm font-medium">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-muted-foreground transition hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-4 lg:pl-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Next step
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Walk through the sample onboarding to see typed funnel state and analytics hooks.
            </p>
            <ButtonLink href="/onboarding" variant="secondary" size="md" className="mt-5 w-full sm:w-auto">
              Open sample funnel
            </ButtonLink>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-muted-foreground">
            © {year} {siteConfig.name}. Demo for portfolio and applications.
          </p>
          <p className="text-xs text-muted-foreground/80">
            Built with Next.js App Router · TypeScript · Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
