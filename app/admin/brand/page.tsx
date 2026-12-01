import type { Metadata } from "next";
import { brandFontVariables } from "@/lib/fonts";
import { cn } from "@/lib/utils";
import {
  BookCard,
  BowMark,
  BrandButton,
  Doodle,
  DOODLE_NAMES,
  GENRE_KEYS,
  GenreChip,
  HandNote,
  LabelBox,
  RatingBadge,
  Stamp,
  StickerTitle,
  VideoCover,
  WashiTape,
  Wordmark,
} from "@/components/brand";

export const metadata: Metadata = { title: "الهوية البصرية" };

// Internal preview of the brand components (redesign phase 2), so the look
// can be reviewed before the public sections are rebuilt with them. The
// sample content is illustrative.

const SWATCHES = [
  ["coral", "bg-coral", "#d9573f", "اللون الأساسي، الكتل الكبيرة"],
  ["coral-deep", "bg-coral-deep", "#b5402c", "الأزرار واللينكات"],
  ["bow", "bg-bow", "#a3262a", "الفيونكة والتقييم"],
  ["paper", "bg-paper", "#fbf4e8", "خلفية الصفحات"],
  ["paper-raised", "bg-paper-raised", "#fffdf8", "الكروت"],
  ["blush", "bg-blush", "#f3cfc9", "قسم التواصل"],
  ["mustard", "bg-mustard", "#f2b33d", "أسماء الكتب والنجوم"],
  ["clover", "bg-clover", "#6f8f5e", "زينة"],
  ["walnut", "bg-walnut", "#7a4a2b", "خط الرف والفواصل"],
  ["ink", "bg-ink", "#2b211c", "النص"],
] as const;

function Section({ title, note, children, className }: { title: string; note?: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={cn("border-t-2 border-walnut py-10", className)}>
      <h2 className="font-display text-[1.75rem] leading-tight">{title}</h2>
      {note && <p className="mt-1 max-w-[65ch] text-[0.9375rem] text-ink-muted">{note}</p>}
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default function BrandPreviewPage() {
  return (
    <div className={cn("brand -m-4 min-h-0 p-6 lg:-m-8 lg:p-10", brandFontVariables)}>
      <header className="flex flex-wrap items-end justify-between gap-6 pb-8">
        <div>
          <h1 className="font-display text-[2.5rem] leading-tight">الهوية البصرية</h1>
          <p className="mt-1 max-w-[60ch] text-ink-muted">
            مكوّنات Books with Arwa اللي هيتبني بيها الموقع. الصفحة دي للمراجعة بس ومش ظاهرة للزوار.
          </p>
        </div>
        <Wordmark size="lg" />
      </header>

      <Section title="الألوان" note="الأبيض على الكورال للعناوين الكبيرة بس. أي نص صغير أحمر يبقى coral-deep.">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {SWATCHES.map(([name, bg, hex, use]) => (
            <li key={name} className="overflow-hidden rounded-card border border-line bg-paper-raised">
              <div className={cn("h-16", bg)} />
              <div className="p-3 text-sm">
                <p dir="ltr" className="text-end font-semibold">
                  {name} <span className="font-normal text-ink-muted">{hex}</span>
                </p>
                <p className="text-ink-muted">{use}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="اللوجو">
        <div className="flex flex-wrap items-center gap-8">
          <Wordmark size="md" />
          <span className="rounded-frame bg-coral px-6 py-4">
            <Wordmark tone="coral" size="md" />
          </span>
          <BowMark variant="tile" className="h-16 w-16" label="شعار Books with Arwa" />
          <Wordmark size="sm" withArabic={false} />
        </div>
      </Section>

      <Section title="العناوين" note="شريط واشي واحد في الشاشة. العنوان الأبيض على الكورال بس.">
        <div className="flex flex-wrap items-center gap-8">
          <WashiTape>عن أروى</WashiTape>
          <WashiTape variant="blush">قرأت مؤخرًا</WashiTape>
          <WashiTape variant="mustard">الأكثر طلبًا</WashiTape>
          <LabelBox>كُدمبل</LabelBox>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-10 rounded-card bg-coral p-8">
          <StickerTitle as="p">مراجِعة كتب</StickerTitle>
          <StickerTitle as="p" lang="en">
            Wrap up
          </StickerTitle>
          <span className="flex items-center gap-2">
            <Doodle name="loop-arrow" tone="chalk" className="h-12 w-20" />
            <HandNote tone="chalk">so loved</HandNote>
          </span>
        </div>
      </Section>

      <Section title="الشخبطة" note="زينة بس، من ٢ لـ ٤ في الشاشة، والسهم بيشاور على الحاجة اللي بنتكلم عنها.">
        <div className="flex flex-wrap items-center gap-6">
          {DOODLE_NAMES.map((n) => (
            <Doodle key={n} name={n} className={n === "loop-arrow" ? "h-12 w-20" : "h-12 w-12"} />
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-6 rounded-card bg-coral p-6">
          {DOODLE_NAMES.map((n) => (
            <Doodle key={n} name={n} tone="chalk" className={n === "loop-arrow" ? "h-12 w-20" : "h-12 w-12"} />
          ))}
        </div>
      </Section>

      <Section title="التقييم والتصنيفات" note="التقييم دايمًا من ٥ وأنصاص مسموحة. كل تصنيف ليه لون ثابت.">
        <div className="flex flex-wrap items-center gap-4">
          <RatingBadge value={5} />
          <RatingBadge value={4.5} />
          <RatingBadge value={3} />
          <RatingBadge value={4} compact />
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {GENRE_KEYS.map((g) => (
            <GenreChip key={g} genre={g} />
          ))}
        </div>
      </Section>

      <Section title="الأزرار" note="الزرار الأساسي مرة واحدة في الشاشة.">
        <div className="flex flex-wrap items-center gap-4">
          <BrandButton>اطلب تعاون</BrandButton>
          <BrandButton variant="secondary">شوف الباقات</BrandButton>
          <BrandButton size="lg">ابعت الرسالة</BrandButton>
          <BrandButton disabled>جاري الإرسال…</BrandButton>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-4 rounded-card bg-coral p-6">
          <BrandButton variant="on-coral">شوف الباقات</BrandButton>
          <BrandButton asChild variant="secondary">
            <a href="#top">لينك بشكل زرار</a>
          </BrandButton>
        </div>
      </Section>

      <Section title="كارت الكتاب" note="مثال بمحتوى توضيحي. الغلاف الحقيقي هيتحط لما يتضاف قسم «قرأت مؤخرًا».">
        <div className="grid gap-10 pt-4 md:grid-cols-2">
          <BookCard
            title="لأنها كيارا"
            author="اسم الكاتب"
            pages={240}
            rating={4.5}
            verdict="نهايتها هتفرّحك، بس البداية محتاجة صبر شوية."
            genres={["literary"]}
            readAt="2026-11-10"
            href="https://www.tiktok.com/@bookswitharwa"
          />
          <BookCard
            title="صديقي السيكوباتي"
            author="اسم الكاتب"
            pages={310}
            rating={4}
            coverTone="ink"
            verdict="مش لكل الناس، بس لو بتحب الإثارة النفسية هتخلّصها في يومين."
            genres={["thriller", "mystery"]}
            readAt="2026-10-02"
          />
        </div>
      </Section>

      <Section title="غلاف الفيديو" note="من غير فيديو بيرسم المكتبة، ومع فيديو العنوان والشخبطة بييجوا فوقه.">
        <div className="grid max-w-3xl grid-cols-2 gap-5 sm:grid-cols-3">
          <VideoCover title="لأنها كيارا" label="رواية" doodles={["sparkle", "heart"]} />
          <VideoCover title="wrap up" titleLang="en" doodles={["star"]} />
          <VideoCover title="جريمة على لوح الشطرنج" label="إثارة" doodles={["swirl"]} />
        </div>
      </Section>

      <Section title="الختم">
        <div className="flex flex-wrap items-center gap-6">
          <Stamp>READ · NOV 2026</Stamp>
          <Stamp>ARABIC BOOKS</Stamp>
        </div>
      </Section>
    </div>
  );
}
