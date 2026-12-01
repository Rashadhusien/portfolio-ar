"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Edit, Eye, EyeOff, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { MediaUpload } from "@/components/admin/shared/media-upload";
import { runAction } from "@/components/admin/shared/run-action";
import { ConfirmDialog } from "@/components/admin/shared/confirm-dialog";
import { BookCard } from "@/components/brand/book-card";
import { createBook, deleteBook, toggleBookVisibility, updateBook } from "@/lib/actions/books.actions";
import {
  BOOK_COVER_TONE_LABELS,
  BOOK_COVER_TONES,
  BOOK_GENRE_LABELS,
  BOOK_GENRES,
  MAX_GENRES_PER_BOOK,
  VERDICT_MAX,
  type BookCoverTone,
  type BookGenre,
} from "@/lib/books";
import type { Book } from "@/lib/schema";
import { cn } from "@/lib/utils";

const RATINGS = Array.from({ length: 10 }, (_, i) => (i + 1) / 2).reverse(); // 5 … 0.5

const selectClass =
  "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

function asGenres(values: string[]): BookGenre[] {
  return values.filter((g): g is BookGenre => (BOOK_GENRES as readonly string[]).includes(g));
}

function asTone(value: string): BookCoverTone {
  return (BOOK_COVER_TONES as readonly string[]).includes(value) ? (value as BookCoverTone) : "coral";
}

export function BooksManager({ initialBooks, brandClassName }: { initialBooks: Book[]; brandClassName: string }) {
  const books = initialBooks;
  const router = useRouter();
  const [editing, setEditing] = useState<Book | null>(null);
  const [open, setOpen] = useState(false);
  const [coverUrl, setCoverUrl] = useState("");
  const [genres, setGenres] = useState<BookGenre[]>([]);
  const [isVisible, setIsVisible] = useState(true);
  const [verdictLength, setVerdictLength] = useState(0);

  function startEdit(book: Book | null) {
    setEditing(book);
    setCoverUrl(book?.coverUrl ?? "");
    setGenres(asGenres(book?.genres ?? []));
    setIsVisible(book?.isVisible ?? true);
    setVerdictLength(book?.verdict.length ?? 0);
    setOpen(true);
  }

  function toggleGenre(g: BookGenre, checked: boolean) {
    setGenres((cur) => (checked ? [...cur, g] : cur.filter((x) => x !== g)));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    fd.set("coverUrl", coverUrl);
    fd.delete("genres");
    genres.forEach((g) => fd.append("genres", g));
    fd.set("isVisible", String(isVisible));
    await runAction(
      () => (editing ? updateBook(editing.id, fd) : createBook(fd)),
      () => {
        setOpen(false);
        router.refresh();
      },
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between gap-4">
          <CardTitle>الكتب ({books.length})</CardTitle>
          <Dialog open={open} onOpenChange={(v) => (v ? setOpen(true) : (setOpen(false), setEditing(null)))}>
            <DialogTrigger asChild>
              <Button onClick={() => startEdit(null)}>
                <Plus className="ml-1 h-4 w-4" />
                إضافة كتاب
              </Button>
            </DialogTrigger>
            <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{editing ? "تعديل كتاب" : "إضافة كتاب"}</DialogTitle>
              </DialogHeader>
              <form key={editing?.id ?? "new"} onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="book-title">اسم الكتاب</Label>
                    <Input id="book-title" name="title" defaultValue={editing?.title} required maxLength={120} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="book-author">الكاتب</Label>
                    <Input id="book-author" name="author" defaultValue={editing?.author} required maxLength={120} />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>الغلاف (اختياري)</Label>
                  {coverUrl && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={coverUrl} alt="" className="h-40 w-auto rounded border object-contain" />
                  )}
                  <MediaUpload type="image" onUpload={setCoverUrl} />
                  <Input
                    aria-label="رابط الغلاف"
                    value={coverUrl}
                    onChange={(e) => setCoverUrl(e.target.value)}
                    placeholder="رابط Cloudinary، أو سيبه فاضي ويترسم غلاف ملوّن"
                    dir="ltr"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="space-y-2">
                    <Label htmlFor="book-rating">التقييم من 5</Label>
                    <select
                      id="book-rating"
                      name="rating"
                      defaultValue={String(editing?.rating ?? 4)}
                      className={selectClass}
                      required
                    >
                      {RATINGS.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="book-tone">لون الغلاف المرسوم</Label>
                    <select
                      id="book-tone"
                      name="coverTone"
                      defaultValue={editing?.coverTone ?? "coral"}
                      className={selectClass}
                    >
                      {BOOK_COVER_TONES.map((t) => (
                        <option key={t} value={t}>
                          {BOOK_COVER_TONE_LABELS[t]}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="book-pages">عدد الصفحات</Label>
                    <Input id="book-pages" name="pages" type="number" min={1} defaultValue={editing?.pages ?? ""} />
                  </div>
                </div>

                <fieldset className="space-y-2">
                  <legend className="text-sm font-medium">
                    التصنيف <span className="text-muted-foreground">({MAX_GENRES_PER_BOOK} بالكتير)</span>
                  </legend>
                  <div className="flex flex-wrap gap-x-5 gap-y-2">
                    {BOOK_GENRES.map((g) => {
                      const checked = genres.includes(g);
                      const full = !checked && genres.length >= MAX_GENRES_PER_BOOK;
                      return (
                        <label key={g} className={cn("flex items-center gap-2 text-sm", full && "opacity-50")}>
                          <input
                            type="checkbox"
                            checked={checked}
                            disabled={full}
                            onChange={(e) => toggleGenre(g, e.target.checked)}
                            className="h-4 w-4"
                          />
                          {BOOK_GENRE_LABELS[g]}
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="space-y-2">
                  <div className="flex items-baseline justify-between">
                    <Label htmlFor="book-verdict">رأيك في جملة</Label>
                    <span className={cn("text-xs", verdictLength > VERDICT_MAX ? "text-destructive" : "text-muted-foreground")}>
                      {verdictLength}/{VERDICT_MAX}
                    </span>
                  </div>
                  <Textarea
                    id="book-verdict"
                    name="verdict"
                    defaultValue={editing?.verdict}
                    required
                    maxLength={VERDICT_MAX}
                    rows={2}
                    placeholder="نهايتها هتفرّحك، بس البداية محتاجة صبر شوية."
                    onChange={(e) => setVerdictLength(e.target.value.length)}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="book-review">لينك المراجعة (اختياري)</Label>
                    <Input
                      id="book-review"
                      name="reviewUrl"
                      defaultValue={editing?.reviewUrl ?? ""}
                      placeholder="https://www.tiktok.com/..."
                      dir="ltr"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="book-read-at">خلّصته إمتى (اختياري)</Label>
                    <Input id="book-read-at" name="readAt" type="date" defaultValue={editing?.readAt ?? ""} dir="ltr" />
                  </div>
                </div>

                <div className="grid items-end gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="book-order">الترتيب</Label>
                    <Input id="book-order" name="displayOrder" type="number" min={0} defaultValue={editing?.displayOrder ?? 0} />
                  </div>
                  <div className="flex items-center gap-2 pb-2">
                    <Switch id="book-visible" checked={isVisible} onCheckedChange={setIsVisible} />
                    <Label htmlFor="book-visible">ظاهر في الموقع</Label>
                  </div>
                </div>

                <Button type="submit">{editing ? "حفظ التعديل" : "إضافة الكتاب"}</Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>

      <CardContent>
        {books.length === 0 ? (
          <p className="py-8 text-center text-muted-foreground">
            لسه مفيش كتب. أول كتاب تضيفه هيظهر في قسم «قرأت مؤخرًا» في الصفحة الرئيسية.
          </p>
        ) : (
          <ul className={cn("brand grid gap-10 rounded-lg p-6 pt-10 md:grid-cols-2", brandClassName)}>
            {books.map((b) => (
              <li key={b.id} className={cn("space-y-3", !b.isVisible && "opacity-60")}>
                <BookCard
                  title={b.title}
                  author={b.author}
                  rating={b.rating}
                  verdict={b.verdict}
                  genres={asGenres(b.genres)}
                  pages={b.pages ?? undefined}
                  coverUrl={b.coverUrl}
                  coverTone={asTone(b.coverTone)}
                  readAt={b.readAt}
                  href={b.reviewUrl}
                />
                <div className="flex flex-wrap items-center gap-2 font-sans">
                  <Button variant="outline" size="sm" onClick={() => startEdit(b)}>
                    <Edit className="ml-1 h-4 w-4" />
                    تعديل
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => runAction(() => toggleBookVisibility(b.id, !b.isVisible), () => router.refresh())}
                  >
                    {b.isVisible ? <EyeOff className="ml-1 h-4 w-4" /> : <Eye className="ml-1 h-4 w-4" />}
                    {b.isVisible ? "إخفاء" : "إظهار"}
                  </Button>
                  <ConfirmDialog
                    trigger={
                      <Button variant="destructive" size="sm">
                        <Trash2 className="ml-1 h-4 w-4" />
                        حذف
                      </Button>
                    }
                    title="حذف الكتاب"
                    description={`حذف «${b.title}»؟ الحذف نهائي.`}
                    onConfirm={() => runAction(() => deleteBook(b.id), () => router.refresh())}
                  />
                  {!b.isVisible && <span className="text-sm text-muted-foreground">مخفي من الموقع</span>}
                </div>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
