"use client";

import { Suspense, useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowRight, Lock } from "lucide-react";
import { BrandButton } from "@/components/brand/review-bits";
import { Wordmark } from "@/components/brand/wordmark";

function AdminLoginContent() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const [rateLimited, setRateLimited] = useState(false);
  const blocked = rateLimited || searchParams.get("blocked") === "true";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setRateLimited(false);

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.code === "rate_limited") {
        setRateLimited(true);
      } else if (result?.error) {
        setError("البريد الإلكتروني أو كلمة المرور مش صح.");
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch {
      setError("حصلت مشكلة في الاتصال، جرّب تاني.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-coral px-4 py-10">
      <Wordmark tone="coral" size="md" />

      <div className="w-full max-w-sm rounded-card bg-paper-raised p-6 shadow-brand-card sm:p-8">
        <h1 className="font-display text-[1.75rem] leading-tight text-ink">تسجيل الدخول</h1>
        <p className="mt-1 text-sm text-ink-muted">لوحة التحكم الخاصة بالموقع</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate={false}>
          <div className="space-y-2">
            <Label htmlFor="email">البريد الإلكتروني</Label>
            <Input
              id="email"
              type="email"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              dir="ltr"
              className="h-11 text-start"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">كلمة المرور</Label>
            <Input
              id="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              dir="ltr"
              className="h-11 text-start"
            />
          </div>

          <div role="alert" aria-live="assertive">
            {blocked && (
              <p className="flex items-start gap-2 rounded-lg border border-bow/30 bg-bow/10 p-3 text-sm text-bow">
                <Lock aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
                محاولات دخول كتير. الدخول متوقف مؤقتًا، جرّب تاني بعد ١٥ دقيقة.
              </p>
            )}
            {error && !blocked && (
              <p className="rounded-lg border border-bow/30 bg-bow/10 p-3 text-sm text-bow">{error}</p>
            )}
          </div>

          <BrandButton type="submit" size="lg" className="w-full" disabled={loading}>
            {loading ? "جاري الدخول…" : "دخول"}
          </BrandButton>
        </form>
      </div>

      <Link
        href="/"
        className="inline-flex min-h-11 items-center gap-2 rounded-full bg-chalk px-4 text-sm font-semibold text-coral-deep shadow-sticker"
      >
        <ArrowRight aria-hidden="true" className="h-4 w-4" />
        رجوع للموقع
      </Link>
    </div>
  );
}

export default function AdminLogin() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center bg-coral text-chalk">جاري التحميل…</div>}>
      <AdminLoginContent />
    </Suspense>
  );
}
