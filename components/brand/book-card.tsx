import Image from "next/image";
import { ArrowUpLeft } from "lucide-react";
import { isSafeImageSrc, isSafeLink } from "@/lib/validation/url-checks";
import { cn } from "@/lib/utils";
import { BowMark } from "./wordmark";
import { RatingBadge, GenreChip, type Genre } from "./review-bits";
import { Stamp } from "./titles";

export type BookCardProps = {
  title: string;
  author: string;
  /** Out of 5, halves allowed. */
  rating: number;
  /** One Egyptian-Arabic sentence, two lines at most. */
  verdict: string;
  genres?: Genre[];
  pages?: number;
  /** Real cover photo (local path or Cloudinary). Falls back to a coloured cover. */
  coverUrl?: string | null;
  /** Fallback cover colour when there is no photo. */
  coverTone?: "coral" | "ink" | "clover" | "walnut" | "bow";
  /** When she finished it; shown as a typewriter stamp. */
  readAt?: Date | string | null;
  /** Link to the full review (TikTok, Instagram, Fable…). */
  href?: string | null;
  className?: string;
};

const COVER_TONES = {
  coral: "bg-coral-deep",
  ink: "bg-ink",
  clover: "bg-clover-deep",
  walnut: "bg-walnut",
  bow: "bg-bow",
} as const;

function stampDate(value: BookCardProps["readAt"]) {
  if (!value) return null;
  const d = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(d.getTime())) return null;
  const month = d.toLocaleString("en-US", { month: "short", timeZone: "UTC" }).toUpperCase();
  return `READ · ${month} ${d.getUTCFullYear()}`;
}

/**
 * Review card: cover, title, author, rating, genre chips, a one-line verdict,
 * a typewriter date stamp and the bow pinned on top. Paper-raised on paper.
 */
export function BookCard({
  title,
  author,
  rating,
  verdict,
  genres = [],
  pages,
  coverUrl,
  coverTone = "coral",
  readAt,
  href,
  className,
}: BookCardProps) {
  const stamp = stampDate(readAt);
  const cover = coverUrl && isSafeImageSrc(coverUrl) ? coverUrl : null;
  const link = href && isSafeLink(href) ? href : null;

  return (
    <article
      className={cn(
        "relative grid grid-cols-[5.75rem_1fr] gap-4 rounded-card border border-line bg-paper-raised p-5 pb-12 shadow-brand-card sm:grid-cols-[7rem_1fr] sm:p-6 sm:pb-12",
        className,
      )}
    >
      <BowMark className="absolute -top-5 end-6 h-11 w-11 drop-shadow-[0_2px_0_rgb(255_253_248)]" />

      <div
        className={cn(
          "relative aspect-[2/3] w-full overflow-hidden rounded-s-[4px] rounded-e-card shadow-[inset_-8px_0_0_rgb(0_0_0/0.15)]",
          !cover && COVER_TONES[coverTone],
        )}
      >
        {cover ? (
          <Image src={cover} alt={`غلاف ${title}`} fill sizes="112px" className="object-cover" />
        ) : (
          <span className="absolute inset-x-2 bottom-2 font-display text-base leading-tight text-chalk" aria-hidden="true">
            {title}
          </span>
        )}
      </div>

      <div className="min-w-0">
        <h3 className="font-display text-[1.75rem] leading-tight text-ink">{title}</h3>
        <p className="mt-1 text-[0.8125rem] leading-5 text-ink-muted">
          {author}
          {pages ? ` · ${pages.toLocaleString("ar-EG")} صفحة` : null}
        </p>
        <RatingBadge value={rating} className="mt-3" />
        <p className="mt-3 line-clamp-2 text-[0.9375rem] leading-6 text-ink">{verdict}</p>
        {genres.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-2" aria-label="التصنيف">
            {genres.map((g) => (
              <li key={g}>
                <GenreChip genre={g} />
              </li>
            ))}
          </ul>
        )}
        {link && (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex min-h-11 items-center gap-1 font-semibold text-coral-deep underline decoration-1 underline-offset-4 hover:decoration-2"
          >
            المراجعة كاملة
            <ArrowUpLeft aria-hidden="true" className="h-4 w-4" />
            <span className="sr-only">: {title}</span>
          </a>
        )}
      </div>

      {stamp && <Stamp className="absolute bottom-3.5 end-5">{stamp}</Stamp>}
    </article>
  );
}
