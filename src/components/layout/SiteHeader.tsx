import Link from "next/link";
import { mainNav, siteConfig } from "@/lib/config/site";
import { ButtonLink } from "@/components/ui/ButtonLink";

/**
 * Sticky top navigation — clear hierarchy, comfortable tap targets, subtle depth.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/75 backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5 rounded-lg outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent/40"
        >
          <span
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-sm font-bold text-accent-foreground shadow-sm ring-1 ring-black/5 transition group-hover:shadow-md dark:ring-white/10"
            aria-hidden
          >
            M
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-[15px] font-semibold tracking-tight text-foreground">
              {siteConfig.name}
            </span>
            <span className="mt-0.5 hidden text-[11px] font-medium uppercase tracking-wider text-muted-foreground sm:block">
              Portfolio
            </span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Primary"
        >
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="relative rounded-lg px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground after:pointer-events-none after:absolute after:inset-x-3 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform hover:after:scale-x-100"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <nav className="flex items-center gap-1 md:hidden" aria-label="Primary mobile">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-2.5 py-2 text-xs font-semibold text-muted-foreground transition hover:bg-surface-muted hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <ButtonLink
            href="/onboarding"
            size="sm"
            className="shadow-sm sm:h-11 sm:px-6 sm:text-sm"
          >
            Try funnel
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}
