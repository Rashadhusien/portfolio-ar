import type { Metadata } from "next";
import { getBooks } from "@/lib/actions/books.actions";
import { BooksManager } from "@/components/admin/books/books-manager";
import { brandFontVariables } from "@/lib/fonts";

export const metadata: Metadata = { title: "قرأت مؤخرًا" };

export default async function BooksPage() {
  const books = await getBooks();
  return (
    <div className="space-y-8">
      <div>
        <h1 className="mb-2 text-3xl font-bold">قرأت مؤخرًا</h1>
        <p className="text-muted-foreground">
          الكتب اللي بتظهر في الصفحة الرئيسية ككروت مراجعة. بيظهر أول 6 كتب ظاهرة حسب الترتيب، وبعدين الأحدث قراية.
        </p>
      </div>
      <BooksManager initialBooks={books} brandClassName={brandFontVariables} />
    </div>
  );
}
