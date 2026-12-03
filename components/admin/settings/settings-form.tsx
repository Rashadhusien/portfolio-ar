"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { updateSiteSettings } from "@/lib/actions/settings.actions";
import { toast } from "sonner";
import { SEASON_SETTINGS, SEASON_SETTING_LABELS } from "@/lib/seasons";

interface SettingsFormProps {
  initialData: {
    brandName?: string;
    metaTitle?: string;
    metaDescription?: string;
    ogLocale?: string;
    faviconUrl?: string;
    logoUrl?: string;
    servicesTitle?: string;
    portfolioTitle?: string;
    pricingTitle?: string;
    booksTitle?: string;
    seasonTheme?: string;
    christmasFrom?: string;
    christmasTo?: string;
    pricingNote?: string;
  };
}

export function SettingsForm({ initialData }: SettingsFormProps) {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    try {
      const result = await updateSiteSettings(formData);
      if (result.error) {
        toast.error(result.error);
      } else {
        toast.success(result.success);
      }
    } catch (error) {
      toast.error("حدث خطأ أثناء التحديث");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>إعدادات الموقع</CardTitle>
        <CardDescription>
          قم بتحديث المعلومات الأساسية لموقعك
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="brandName">اسم العلامة التجارية</Label>
            <Input
              id="brandName"
              name="brandName"
              defaultValue={initialData.brandName}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="metaTitle">عنوان الميتا</Label>
            <Input
              id="metaTitle"
              name="metaTitle"
              defaultValue={initialData.metaTitle}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="metaDescription">وصف الميتا</Label>
            <Textarea
              id="metaDescription"
              name="metaDescription"
              defaultValue={initialData.metaDescription}
              required
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="ogLocale">اللغة</Label>
            <Input
              id="ogLocale"
              name="ogLocale"
              defaultValue={initialData.ogLocale}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="faviconUrl">رابط أيقونة الموقع (اختياري)</Label>
            <Input
              id="faviconUrl"
              name="faviconUrl"
              defaultValue={initialData.faviconUrl}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="logoUrl">رابط الشعار (اختياري)</Label>
            <Input
              id="logoUrl"
              name="logoUrl"
              defaultValue={initialData.logoUrl}
            />
          </div>

          <fieldset className="space-y-3 border-t pt-6">
            <legend className="text-base font-semibold">الثيم الموسمي</legend>
            <p className="text-sm text-muted-foreground">
              زينة بتتحط فوق الهوية الأساسية (الألوان والخطوط زي ما هي). التغيير بيظهر في الموقع على طول.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {SEASON_SETTINGS.map((value) => (
                <label
                  key={value}
                  className="flex cursor-pointer gap-3 rounded-lg border p-4 has-[:checked]:border-primary has-[:checked]:bg-primary/5"
                >
                  <input
                    type="radio"
                    name="seasonTheme"
                    value={value}
                    defaultChecked={(initialData.seasonTheme ?? "none") === value}
                    className="mt-1 h-4 w-4 accent-[hsl(var(--primary))]"
                  />
                  <span>
                    <span className="block font-semibold">{SEASON_SETTING_LABELS[value].label}</span>
                    <span className="block text-sm text-muted-foreground">{SEASON_SETTING_LABELS[value].hint}</span>
                  </span>
                </label>
              ))}
            </div>

            <div className="grid gap-4 rounded-lg border border-dashed p-4 sm:grid-cols-2">
              <p className="text-sm text-muted-foreground sm:col-span-2">
                فترة الكريسماس في الوضع التلقائي (شهر-يوم). لو البداية بعد النهاية، الفترة بتعدّي على رأس السنة.
              </p>
              <div className="space-y-2">
                <Label htmlFor="christmasFrom">من</Label>
                <Input
                  id="christmasFrom"
                  name="christmasFrom"
                  dir="ltr"
                  inputMode="numeric"
                  placeholder="12-15"
                  pattern="(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])"
                  defaultValue={initialData.christmasFrom ?? "12-15"}
                  className="text-start"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="christmasTo">لحد</Label>
                <Input
                  id="christmasTo"
                  name="christmasTo"
                  dir="ltr"
                  inputMode="numeric"
                  placeholder="01-06"
                  pattern="(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])"
                  defaultValue={initialData.christmasTo ?? "01-06"}
                  className="text-start"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <span className="text-sm text-muted-foreground">شوف قبل ما تفعّل:</span>
              <a href="/preview/christmas" target="_blank" rel="noopener" className="text-sm font-semibold text-primary underline underline-offset-4">
                معاينة الكريسماس
              </a>
              <a href="/preview/ramadan" target="_blank" rel="noopener" className="text-sm font-semibold text-primary underline underline-offset-4">
                معاينة رمضان
              </a>
            </div>
          </fieldset>

          <fieldset className="space-y-6 border-t pt-6">
            <legend className="text-base font-semibold">نصوص الأقسام</legend>

            <div className="space-y-2">
              <Label htmlFor="servicesTitle">عنوان قسم الخدمات</Label>
              <Input
                id="servicesTitle"
                name="servicesTitle"
                defaultValue={initialData.servicesTitle ?? "الخدمات"}
                required
                maxLength={80}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="portfolioTitle">عنوان قسم الأعمال</Label>
              <Input
                id="portfolioTitle"
                name="portfolioTitle"
                defaultValue={initialData.portfolioTitle ?? "أعمالي السابقة"}
                required
                maxLength={80}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="booksTitle">عنوان قسم الكتب</Label>
              <Input
                id="booksTitle"
                name="booksTitle"
                defaultValue={initialData.booksTitle ?? "قرأت مؤخرًا"}
                required
                maxLength={80}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="pricingTitle">عنوان قسم الأسعار</Label>
              <Input
                id="pricingTitle"
                name="pricingTitle"
                defaultValue={initialData.pricingTitle ?? "الأسعار"}
                required
                maxLength={80}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="pricingNote">ملاحظة أسفل الأسعار (اتركها فارغة لإخفائها)</Label>
              <Textarea
                id="pricingNote"
                name="pricingNote"
                defaultValue={
                  initialData.pricingNote ??
                  "الأسعار قابلة للتفاوض حسب طبيعة التعاون والمتطلبات الخاصة"
                }
                rows={2}
                maxLength={500}
              />
            </div>
          </fieldset>

          <Button type="submit" disabled={loading}>
            {loading ? "جاري الحفظ..." : "حفظ التغييرات"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}