import Link from "next/link";
import type { Route } from "next";

type Variant = "primary" | "secondary" | "ghost";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-accent text-accent-foreground shadow-sm hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
  secondary:
    "border border-foreground/15 bg-background hover:bg-foreground/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/30",
  ghost: "text-foreground/80 hover:text-foreground underline-offset-4 hover:underline",
};

type ButtonLinkProps = {
  href: Route | string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
};

/**
 * Styled Next.js `<Link>` — keeps button-like CTAs accessible (real `<a>` href).
 */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: ButtonLinkProps) {
  const base =
    "inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium transition";

  return (
    <Link href={href} className={`${base} ${variantClasses[variant]} ${className}`}>
      {children}
    </Link>
  );
}
