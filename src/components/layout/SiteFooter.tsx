import Link from "next/link";
import { mainNav, siteConfig } from "@/lib/config/site";

/** Footer mirrors header links for consistency (heatmap-friendly redundancy). */
export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-foreground/10 bg-foreground/[0.02] py-10 text-sm text-foreground/60">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-medium text-foreground">{siteConfig.name}</p>
          <p className="mt-1 max-w-md">{siteConfig.tagline}</p>
        </div>
        <ul className="flex flex-wrap gap-4">
          {mainNav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="hover:text-foreground">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <p className="mx-auto mt-8 max-w-5xl px-4 text-xs sm:px-6">
        © {year} {siteConfig.name}. Demo project for portfolio / applications.
      </p>
    </footer>
  );
}
