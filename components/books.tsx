"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { stickIn } from "@/lib/gsap";
import { BookCard, WashiTape } from "@/components/brand";
import type { BookCoverTone, BookGenre } from "@/lib/books";
import { SeasonSticker } from "@/components/brand";
import type { Season } from "@/lib/seasons";

export type BookItem = {
  id: string;
  title: string;
  author: string;
  rating: number;
  verdict: string;
  genres: BookGenre[];
  pages: number | null;
  coverUrl: string | null;
  coverTone: BookCoverTone;
  readAt: string | null;
  reviewUrl: string | null;
};

/** «قرأت مؤخرًا»: her latest reads as review cards on the journal paper. */
export function Books({ title, items, season = null }: { title: string; items: BookItem[]; season?: Season | null }) {
  const container = useRef<HTMLElement>(null);

  useGSAP(() => {
    stickIn(container, "[data-stick]", { stagger: 0.1 });
  }, { scope: container });

  if (items.length === 0) return null;

  return (
    <section id="books" ref={container} className="section-space bg-paper">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <span className="inline-flex items-center gap-3">
            <WashiTape as="h2" variant="blush" data-stick>
            {title}
          </WashiTape>
            {season && <SeasonSticker season={season} className="h-12 w-12" />}
          </span>
          <p className="max-w-[30rem] text-[1.0625rem] leading-8 text-ink-muted">
            آخر كتب خلّصتها، وتقييمي ليها من ٥ بصراحة.
          </p>
        </div>

        <ul className="mt-16 grid gap-x-8 gap-y-14 md:grid-cols-2 xl:grid-cols-3">
          {items.map((b) => (
            <li key={b.id} data-stick>
              <BookCard
                title={b.title}
                author={b.author}
                rating={b.rating}
                verdict={b.verdict}
                genres={b.genres}
                pages={b.pages ?? undefined}
                coverUrl={b.coverUrl}
                coverTone={b.coverTone}
                readAt={b.readAt}
                href={b.reviewUrl}
                className="h-full"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
