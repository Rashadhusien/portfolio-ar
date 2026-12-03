import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { auth } from "@/auth";
import { HomePage } from "@/components/home-page";
import { SEASONS, SEASON_SETTING_LABELS, type Season } from "@/lib/seasons";

// Admin-only preview of the homepage with a seasonal theme forced on, so a
// theme can be checked before it's switched on for visitors.
export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "معاينة الثيم الموسمي",
  robots: { index: false, follow: false },
};

export default async function SeasonPreviewPage({ params }: { params: Promise<{ season: string }> }) {
  const { season } = await params;
  if (!(SEASONS as readonly string[]).includes(season)) notFound();

  const session = await auth();
  if (!session?.user?.id) redirect("/admin/login");

  return (
    <>
      <div className="sticky top-0 z-[60] flex flex-wrap items-center justify-center gap-3 bg-ink px-4 py-2 text-sm text-paper">
        <span>
          معاينة: <strong>{SEASON_SETTING_LABELS[season as Season].label}</strong> · الزوار مش شايفين ده
        </span>
        <Link href="/admin/settings" className="font-semibold text-mustard underline underline-offset-4">
          رجوع للإعدادات
        </Link>
      </div>
      <HomePage seasonOverride={season as Season} />
    </>
  );
}
