/**
 * Funnel routes can use their own layout: no marketing footer, tighter focus,
 * room for experiment-specific headers later (e.g. trust badges, progress copy).
 */
export default function OnboardingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <div className="min-h-screen bg-background">{children}</div>;
}
