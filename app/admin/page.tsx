import Link from "next/link";
import { redirect } from "next/navigation";
import { count, eq } from "drizzle-orm";
import { ArrowUpLeft, BookOpen, CreditCard, FolderOpen, Settings, Sparkles } from "lucide-react";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { books, previousWorks, pricingPackages, services, siteSettings } from "@/lib/schema";
import { resolveSeason, SEASON_DECOR, SEASON_SETTING_LABELS, type SeasonSetting } from "@/lib/seasons";
import { SeasonDoodle, WashiTape } from "@/components/brand";

export const metadata = { title: "لوحة التحكم" };

async function counts() {
  // COUNT in the database (was: load every row just to read .length).
  const one = async (table: typeof services | typeof previousWorks | typeof books | typeof pricingPackages) => {
    const [{ total }] = await db.select({ total: count() }).from(table);
    const [{ visible }] = await db.select({ visible: count() }).from(table).where(eq(table.isVisible, true));
    return { total, visible };
  };
  const [svc, works, bookRows, plans] = await Promise.all([
    one(services),
    one(previousWorks),
    one(books),
    one(pricingPackages),
  ]);
  return { svc, works, bookRows, plans };
}

export default async function AdminPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/admin/login");

  const [{ svc, works, bookRows, plans }, settings] = await Promise.all([
    counts(),
    db.query.siteSettings.findFirst({ columns: { seasonTheme: true, christmasFrom: true, christmasTo: true } }),
  ]);
  const seasonSetting = (settings?.seasonTheme ?? "none") as SeasonSetting;
  const season = resolveSeason(seasonSetting, new Date(), settings ?? {});
  const firstName = session.user.name?.split(" ")[0];

  const stats = [
    { label: "أعمال", href: "/admin/works", icon: FolderOpen, ...works },
    { label: "كتب", href: "/admin/books", icon: BookOpen, ...bookRows },
    { label: "خدمات", href: "/admin/services", icon: Sparkles, ...svc },
    { label: "باقات", href: "/admin/pricing", icon: CreditCard, ...plans },
  ];

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <WashiTape variant="blush" className="text-lg sm:text-xl">لوحة التحكم</WashiTape>
        <h1>{firstName ? `أهلًا يا ${firstName}` : "أهلًا بيك"}</h1>
        <p className="text-ink-muted">من هنا بتعدّل كل اللي بيظهر في الموقع. التعديل بيظهر للزوار على طول.</p>
      </div>

      <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {stats.map(({ label, href, icon: Icon, total, visible }) => (
          <li key={href}>
            <Link
              href={href}
              className="flex h-full flex-col gap-2 rounded-card border-2 border-ink bg-paper-raised p-4 shadow-sticker transition-transform hover:-translate-y-0.5 motion-reduce:hover:translate-y-0"
            >
              <span className="flex items-center justify-between text-sm font-semibold text-ink-muted">
                {label}
                <Icon aria-hidden="true" className="h-4 w-4" />
              </span>
              <span className="font-display text-4xl leading-none text-coral-deep">{total}</span>
              <span className="text-xs text-ink-muted">
                {visible === total ? "كلها ظاهرة" : `${visible} ظاهر في الموقع`}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-card border border-line bg-paper-raised p-5 shadow-brand-card">
          <h2 className="text-2xl">الثيم الموسمي</h2>
          <div className="mt-3 flex items-center gap-3">
            {season ? (
              <SeasonDoodle name={SEASON_DECOR[season].heroDoodles[0]} tone="ink" className="h-10 w-10" />
            ) : null}
            <p className="text-ink">
              {SEASON_SETTING_LABELS[seasonSetting].label}
              {seasonSetting === "auto" && (
                <span className="text-ink-muted">
                  {" "}
                  · ظاهر دلوقتي: {season ? SEASON_SETTING_LABELS[season].label : "الأساسي"}
                </span>
              )}
            </p>
          </div>
          <Link
            href="/admin/settings"
            className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-coral-deep underline underline-offset-4"
          >
            <Settings aria-hidden="true" className="h-4 w-4" />
            غيّر الثيم من إعدادات الموقع
          </Link>
        </div>

        <div className="rounded-card border border-line bg-paper-raised p-5 shadow-brand-card">
          <h2 className="text-2xl">اختصارات</h2>
          <ul className="mt-3 grid gap-1">
            {[
              { label: "أضف كتاب قريته", href: "/admin/books" },
              { label: "أضف فيديو جديد", href: "/admin/works" },
              { label: "عدّل الأسعار", href: "/admin/pricing" },
              { label: "شوف شكل الهوية", href: "/admin/brand" },
            ].map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="flex min-h-11 items-center justify-between rounded-full px-3 font-medium text-ink hover:bg-blush/60"
                >
                  {l.label}
                  <ArrowUpLeft aria-hidden="true" className="h-4 w-4 text-coral-deep" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
