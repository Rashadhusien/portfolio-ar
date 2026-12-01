"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useSession } from "next-auth/react";
import { navLinks } from "@/lib/data";
import { cn } from "@/lib/utils";
import { BrandButton, Wordmark } from "@/components/brand";

export function Header({ links: navItems = navLinks }: { links?: { label: string; href: string }[] }) {
  const { data: session } = useSession();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on Escape.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const links = session ? [{ label: "إدارة الموقع", href: "/admin" }, ...navItems] : navItems;

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full bg-paper transition-shadow duration-300",
        scrolled ? "shadow-[0_2px_0_rgb(var(--c-line))]" : "",
      )}
    >
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-6 md:h-20">
        <Link href="/" aria-label="Books with Arwa، الصفحة الرئيسية" onClick={() => setIsOpen(false)}>
          <Wordmark size="sm" className="md:hidden" />
          <Wordmark size="md" className="hidden md:inline-flex" />
        </Link>

        <nav aria-label="التنقل الرئيسي" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-11 items-center text-[0.9375rem] font-medium text-ink underline decoration-transparent decoration-2 underline-offset-[0.45em] transition-[text-decoration-color] duration-200 hover:decoration-coral-deep"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <BrandButton asChild className="hidden sm:inline-flex">
            <Link href="#contact">اطلب تعاون</Link>
          </BrandButton>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-paper-raised shadow-sticker lg:hidden"
            onClick={() => setIsOpen((v) => !v)}
            aria-label={isOpen ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu: a journal page dropping under the header. */}
      <nav
        id="mobile-nav"
        aria-label="التنقل الرئيسي"
        className="border-t-2 border-walnut bg-paper-raised lg:hidden"
        hidden={!isOpen}
      >
        <ul className="container-page grid py-4">
          {links.map((link) => (
            <li key={link.href} className="border-b border-line last:border-b-0">
              <Link
                href={link.href}
                className="flex min-h-12 items-center font-display text-xl text-ink"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="pt-4 sm:hidden">
            <BrandButton asChild className="w-full">
              <Link href="#contact" onClick={() => setIsOpen(false)}>
                اطلب تعاون
              </Link>
            </BrandButton>
          </li>
        </ul>
      </nav>
    </header>
  );
}
