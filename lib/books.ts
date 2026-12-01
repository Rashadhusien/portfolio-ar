// Shared vocabulary for the "recently read" books (DB validation, admin form
// and the public BookCard).

/** Her top genres on Fable; each has one fixed chip colour in the brand. */
export const BOOK_GENRES = ["fantasy", "literary", "thriller", "mystery", "graphic"] as const;
export type BookGenre = (typeof BOOK_GENRES)[number];

/** Arabic names, used by the admin form and the public chips. */
export const BOOK_GENRE_LABELS: Record<BookGenre, string> = {
  fantasy: "فانتازيا",
  literary: "أدب واقعي",
  thriller: "إثارة",
  mystery: "غموض",
  graphic: "روايات مصوّرة",
};

/** Colour of the drawn cover when a book has no cover photo. */
export const BOOK_COVER_TONES = ["coral", "ink", "clover", "walnut", "bow"] as const;
export type BookCoverTone = (typeof BOOK_COVER_TONES)[number];

export const BOOK_COVER_TONE_LABELS: Record<BookCoverTone, string> = {
  coral: "كورال",
  ink: "حبر غامق",
  clover: "أخضر",
  walnut: "خشبي",
  bow: "أحمر الفيونكة",
};

/** The verdict is one sentence, about two lines on the card (never cut off). */
export const VERDICT_MAX = 140;

/** Max genres per book, and how many books the homepage shows. */
export const MAX_GENRES_PER_BOOK = 3;
export const HOMEPAGE_BOOKS_LIMIT = 6;
