"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { ExternalLink, LogOut, Menu, X } from "lucide-react";
import { logout } from "@/lib/actions/auth.actions";
import { cn } from "@/lib/utils";
import { Wordmark } from "@/components/brand/wordmark";
import { ADMIN_BOTTOM_NAV, ADMIN_NAV, activeHref } from "./nav-items";

/** Grouped links, shared by the desktop sidebar and the phone drawer. */
function NavList({ current, onNavigate }: { current: string; onNavigate?: () => void }) {
  return (
    <nav aria-label="أقسام لوحة التحكم" className="space-y-5">
      {ADMIN_NAV.map((group, gi) => (
        <div key={gi}>
          {group.title && (
            <p className="mb-1.5 px-3 text-xs font-semibold tracking-wide text-ink-muted">{group.title}</p>
          )}
          <ul className="space-y-0.5">
            {group.items.map(({ label, href, icon: Icon }) => {
              const active = href === current;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex min-h-11 items-center gap-3 rounded-full px-3 text-[0.9375rem] font-medium transition-colors",
                      active
                        ? "bg-coral-deep text-chalk shadow-sticker"
                        : "text-ink hover:bg-blush/60",
                    )}
                  >
                    <Icon aria-hidden="true" className="h-[18px] w-[18px] shrink-0" />
                    <span className="truncate">{label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function AccountBox({ name, email }: { name?: string | null; email?: string | null }) {
  return (
    <div className="space-y-2 border-t-2 border-dashed border-line pt-4">
      <div className="px-3">
        <p className="truncate text-sm font-semibold text-ink">{name || "المسؤول"}</p>
        {email && (
          <p dir="ltr" className="truncate text-end text-xs text-ink-muted">
            {email}
          </p>
        )}
      </div>
      <Link
        href="/"
        className="flex min-h-11 items-center gap-3 rounded-full px-3 text-[0.9375rem] font-medium text-ink hover:bg-blush/60"
      >
        <ExternalLink aria-hidden="true" className="h-[18px] w-[18px]" />
        عرض الموقع
      </Link>
      <form action={logout}>
        <button
          type="submit"
          className="flex min-h-11 w-full items-center gap-3 rounded-full px-3 text-[0.9375rem] font-medium text-bow hover:bg-bow/10"
        >
          <LogOut aria-hidden="true" className="h-[18px] w-[18px]" />
          تسجيل الخروج
        </button>
      </form>
    </div>
  );
}

/**
 * Admin shell, mobile first:
 * - phones: top bar + bottom tab bar for the most used pages, and a drawer
 *   (from the start edge) with everything else;
 * - large screens: a sticky sidebar.
 */
export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const current = activeHref(pathname);
  const { data: session } = useSession();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Close the drawer on navigation.
  useEffect(() => setDrawerOpen(false), [pathname]);

  // Drawer: Escape closes, focus moves in and back, page doesn't scroll behind.
  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    drawerRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawerOpen(false);
    window.addEventListener("keydown", onKey);
    const menuButton = menuButtonRef.current;
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      menuButton?.focus();
    };
  }, [drawerOpen]);

  return (
    <div className="brand-admin min-h-screen bg-paper">
      {/* Top bar */}
      <header className="sticky top-0 z-40 border-b-2 border-line bg-paper/95 backdrop-blur">
        <div className="flex h-16 items-center justify-between gap-3 px-4 lg:px-6">
          <div className="flex items-center gap-2">
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="فتح القائمة"
              aria-expanded={drawerOpen}
              aria-controls="admin-drawer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-paper-raised shadow-sticker lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <Link href="/admin" className="flex items-center gap-2" aria-label="لوحة التحكم، الرئيسية">
              <Wordmark size="sm" withArabic={false} />
              <span className="hidden rounded-full bg-blush px-2.5 py-0.5 text-xs font-semibold text-ink sm:inline">
                لوحة التحكم
              </span>
            </Link>
          </div>
          <div className="flex items-center gap-1">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-semibold text-ink hover:bg-blush/60"
            >
              <ExternalLink aria-hidden="true" className="h-4 w-4" />
              <span className="hidden sm:inline">عرض الموقع</span>
              <span className="sr-only sm:hidden">عرض الموقع</span>
            </Link>
          </div>
        </div>
      </header>

      <div className="lg:grid lg:grid-cols-[17rem_1fr]">
        {/* Desktop sidebar */}
        <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] flex-col justify-between overflow-y-auto border-e-2 border-line bg-paper-raised p-4 lg:flex">
          <NavList current={current} />
          <AccountBox name={session?.user?.name} email={session?.user?.email} />
        </aside>

        {/* Page */}
        <main id="admin-main" className="mx-auto w-full min-w-0 max-w-5xl px-4 pb-28 pt-6 sm:px-6 lg:pb-12 lg:pt-8">
          {children}
        </main>
      </div>

      {/* Phone drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="إغلاق القائمة"
            className="absolute inset-0 bg-ink/40"
            onClick={() => setDrawerOpen(false)}
          />
          <div
            id="admin-drawer"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="القائمة"
            className="absolute inset-y-0 start-0 flex w-[85%] max-w-xs flex-col gap-4 overflow-y-auto bg-paper-raised p-4 shadow-brand-card"
          >
            <div className="flex items-center justify-between">
              <Wordmark size="sm" />
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="إغلاق القائمة"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-blush/60"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <NavList current={current} onNavigate={() => setDrawerOpen(false)} />
            <div className="mt-auto">
              <AccountBox name={session?.user?.name} email={session?.user?.email} />
            </div>
          </div>
        </div>
      )}

      {/* Phone bottom bar */}
      <nav
        aria-label="التنقل السريع"
        className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-line bg-paper-raised/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
      >
        <ul className="grid grid-cols-5">
          {ADMIN_BOTTOM_NAV.map(({ label, href, icon: Icon }) => {
            const active = href === current;
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex min-h-16 flex-col items-center justify-center gap-1 text-[0.75rem] font-semibold",
                    active ? "text-coral-deep" : "text-ink-muted",
                  )}
                >
                  <span className={cn("rounded-full px-4 py-1", active && "bg-blush")}>
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  {label}
                </Link>
              </li>
            );
          })}
          <li>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              aria-controls="admin-drawer"
              className="flex min-h-16 w-full flex-col items-center justify-center gap-1 text-[0.75rem] font-semibold text-ink-muted"
            >
              <span className="rounded-full px-4 py-1">
                <Menu aria-hidden="true" className="h-5 w-5" />
              </span>
              المزيد
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
}
