/**
 * Public site shell. The brand (colour tokens, fonts) comes from <body> in
 * app/layout.tsx; this layout only groups the public routes.
 */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
