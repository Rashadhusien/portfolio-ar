import {
  BookOpen,
  CreditCard,
  FolderOpen,
  Home,
  Info,
  KeyRound,
  LayoutDashboard,
  MessageSquare,
  Palette,
  Settings,
  Share2,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

export type AdminNavItem = { label: string; href: string; icon: LucideIcon };

/** Sidebar / drawer, grouped the way the site reads top to bottom. */
export const ADMIN_NAV: { title: string; items: AdminNavItem[] }[] = [
  {
    title: "",
    items: [{ label: "الرئيسية", href: "/admin", icon: LayoutDashboard }],
  },
  {
    title: "محتوى الصفحة",
    items: [
      { label: "القسم الرئيسي", href: "/admin/hero", icon: Home },
      { label: "عني", href: "/admin/about", icon: Info },
      { label: "الخدمات", href: "/admin/services", icon: Sparkles },
      { label: "أعمالي السابقة", href: "/admin/works", icon: FolderOpen },
      { label: "قرأت مؤخرًا", href: "/admin/books", icon: BookOpen },
      { label: "الأسعار", href: "/admin/pricing", icon: CreditCard },
    ],
  },
  {
    title: "التواصل",
    items: [
      { label: "معلومات التواصل", href: "/admin/contact", icon: MessageSquare },
      { label: "روابط التواصل", href: "/admin/social", icon: Share2 },
    ],
  },
  {
    title: "الإعدادات",
    items: [
      { label: "إعدادات الموقع", href: "/admin/settings", icon: Settings },
      { label: "الهوية البصرية", href: "/admin/brand", icon: Palette },
      { label: "كلمة المرور", href: "/admin/settings/password", icon: KeyRound },
    ],
  },
];

/** Phone bottom bar: the pages used most, plus a button that opens the drawer. */
export const ADMIN_BOTTOM_NAV: AdminNavItem[] = [
  { label: "الرئيسية", href: "/admin", icon: LayoutDashboard },
  { label: "أعمالي", href: "/admin/works", icon: FolderOpen },
  { label: "الكتب", href: "/admin/books", icon: BookOpen },
  { label: "الإعدادات", href: "/admin/settings", icon: Settings },
];

const ALL_HREFS = ADMIN_NAV.flatMap((g) => g.items.map((i) => i.href));

/** The nav item for a path: exact match, else the longest matching prefix. */
export function activeHref(pathname: string) {
  if (ALL_HREFS.includes(pathname)) return pathname;
  return ALL_HREFS.filter((h) => h !== "/admin" && pathname.startsWith(h + "/")).sort((a, b) => b.length - a.length)[0] ?? "/admin";
}
