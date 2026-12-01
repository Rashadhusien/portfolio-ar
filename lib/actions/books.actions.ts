"use server";

import { db } from "@/lib/db";
import { books } from "@/lib/schema";
import { asc, eq, sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { safeImageSrc, safeLink } from "@/lib/validation/url";
import { BOOK_COVER_TONES, BOOK_GENRES, MAX_GENRES_PER_BOOK, VERDICT_MAX } from "@/lib/books";
import { adminAction, firstIssue, isUuid, MESSAGES, requireAdmin } from "@/lib/actions/helpers";

/** Empty form fields arrive as "" — treat them as "not set". */
const optional = <T extends z.ZodTypeAny>(schema: T) =>
  z.preprocess((v) => (typeof v === "string" && v.trim() === "" ? undefined : v), schema.optional());

const bookSchema = z.object({
  title: z.string().trim().min(1, "اسم الكتاب مطلوب").max(120, "اسم الكتاب طويل جدًا"),
  author: z.string().trim().min(1, "اسم الكاتب مطلوب").max(120, "اسم الكاتب طويل جدًا"),
  coverUrl: optional(safeImageSrc("رابط الغلاف غير صالح")),
  coverTone: z.enum(BOOK_COVER_TONES, { error: "لون الغلاف غير صالح" }),
  rating: z.coerce
    .number({ error: "التقييم مطلوب" })
    .min(0, "التقييم من 0 لـ 5")
    .max(5, "التقييم من 0 لـ 5")
    .refine((n) => Number.isInteger(n * 2), "التقييم بأنصاص بس (مثلًا 4.5)"),
  genres: z
    .array(z.enum(BOOK_GENRES, { error: "تصنيف غير صالح" }))
    .max(MAX_GENRES_PER_BOOK, `اختار ${MAX_GENRES_PER_BOOK} تصنيفات بالكتير`),
  verdict: z.string().trim().min(1, "جملة الرأي مطلوبة").max(VERDICT_MAX, `جملة الرأي طويلة، خليها ${VERDICT_MAX} حرف بالكتير`),
  pages: optional(z.coerce.number().int("عدد الصفحات رقم صحيح").min(1, "عدد الصفحات غير صالح").max(10000)),
  reviewUrl: optional(safeLink("رابط المراجعة غير صالح")),
  readAt: optional(z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "تاريخ القراية غير صالح")),
  displayOrder: z.coerce.number().int().min(0).default(0),
  isVisible: z.coerce.boolean().default(true),
});

function parseBook(formData: FormData) {
  const parsed = bookSchema.safeParse({
    title: formData.get("title"),
    author: formData.get("author"),
    coverUrl: formData.get("coverUrl") ?? undefined,
    coverTone: formData.get("coverTone") || "coral",
    rating: formData.get("rating"),
    genres: [...new Set(formData.getAll("genres").map(String))],
    verdict: formData.get("verdict"),
    pages: formData.get("pages") ?? undefined,
    reviewUrl: formData.get("reviewUrl") ?? undefined,
    readAt: formData.get("readAt") ?? undefined,
    displayOrder: formData.get("displayOrder") ?? 0,
    isVisible: formData.get("isVisible") === "false" ? false : true,
  });
  if (!parsed.success) return parsed;
  // Optional fields left empty are stored as NULL (also clears them on edit).
  const d = parsed.data;
  return {
    success: true as const,
    data: {
      ...d,
      coverUrl: d.coverUrl ?? null,
      pages: d.pages ?? null,
      reviewUrl: d.reviewUrl ?? null,
      readAt: d.readAt ?? null,
    },
  };
}

function revalidate() {
  revalidatePath("/admin/books");
  revalidatePath("/");
}

export async function getBooks() {
  await requireAdmin();
  try {
    return await db.query.books.findMany({
      orderBy: [asc(books.displayOrder), sql`${books.readAt} DESC NULLS LAST`],
    });
  } catch (e) {
    console.error("getBooks DB error:", e);
    return [];
  }
}

export async function createBook(formData: FormData) {
  return adminAction("createBook", async () => {
    const parsed = parseBook(formData);
    if (!parsed.success) return { error: firstIssue(parsed.error) };
    await db.insert(books).values(parsed.data);
    revalidate();
    return { success: "تمت إضافة الكتاب" };
  });
}

export async function updateBook(id: string, formData: FormData) {
  return adminAction("updateBook", async () => {
    if (!isUuid(id)) return { error: MESSAGES.invalidId };
    const parsed = parseBook(formData);
    if (!parsed.success) return { error: firstIssue(parsed.error) };
    const rows = await db
      .update(books)
      .set({ ...parsed.data, updatedAt: new Date() })
      .where(eq(books.id, id))
      .returning({ id: books.id });
    if (!rows.length) return { error: MESSAGES.notFound };
    revalidate();
    return { success: "تم تحديث الكتاب" };
  });
}

export async function deleteBook(id: string) {
  return adminAction("deleteBook", async () => {
    if (!isUuid(id)) return { error: MESSAGES.invalidId };
    const rows = await db.delete(books).where(eq(books.id, id)).returning({ id: books.id });
    if (!rows.length) return { error: MESSAGES.notFound };
    revalidate();
    return { success: "تم حذف الكتاب" };
  });
}

export async function toggleBookVisibility(id: string, isVisible: boolean) {
  return adminAction("toggleBookVisibility", async () => {
    if (!isUuid(id)) return { error: MESSAGES.invalidId };
    const rows = await db
      .update(books)
      .set({ isVisible: Boolean(isVisible), updatedAt: new Date() })
      .where(eq(books.id, id))
      .returning({ id: books.id });
    if (!rows.length) return { error: MESSAGES.notFound };
    revalidate();
    return { success: isVisible ? "الكتاب ظاهر في الموقع" : "الكتاب مخفي من الموقع" };
  });
}
