import Link from "next/link";
import type { Route } from "next";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-accent text-accent-foreground shadow-[0_1px_2px_rgba(12,18,34,0.08)] hover:brightness-[1.03] active:brightness-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
  secondary:
    "border border-border bg-surface text-foreground shadow-sm hover:bg-surface-muted hover:border-border/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent/40",
  ghost:
    "text-muted-foreground hover:text-foreground hover:bg-surface-muted/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent/30",
};

const sizeClasses: Record<Size, string> = {
  sm: "h-9 rounded-full px-4 text-xs font-semibold",
  md: "h-11 rounded-full px-6 text-sm font-semibold",
  lg: "h-12 rounded-full px-8 text-sm font-semibold",
};

type ButtonLinkProps = {
  href: Route | string;
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
};

/**
 * Styled Next.js `<Link>` — keeps button-like CTAs accessible (real `<a>` href).
 */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
}: ButtonLinkProps) {
  const base =
    "inline-flex items-center justify-center gap-2 whitespace-nowrap transition-[box-shadow,transform,background-color,border-color,color,filter] duration-200 ease-out motion-safe:active:scale-[0.98]";

  return (
    <Link
      href={href}
      className={`${base} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
