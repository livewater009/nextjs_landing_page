import Link from "next/link";
import { mainNav, siteConfig } from "@/lib/config/site";
import { ButtonLink } from "@/components/ui/ButtonLink";

/**
 * Sticky top navigation shared across marketing routes.
 *
 * Keeps hierarchy flat: logo → in-page anchors → primary CTA.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-foreground/10 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="font-semibold tracking-tight text-foreground">
          {siteConfig.name}
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-foreground/70 sm:flex">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <ButtonLink href="/onboarding" className="!px-4 !py-2 text-xs sm:text-sm">
          Try sample funnel
        </ButtonLink>
      </div>
    </header>
  );
}
