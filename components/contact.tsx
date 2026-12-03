"use client";

import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { MessageCircle } from "lucide-react";
import emailjs from "@emailjs/browser";
import { drawDoodles, fadeIn, stickIn } from "@/lib/gsap";
import { siteSettings as fallbackSettings } from "@/lib/data";
import { BrandButton, Doodle, WashiTape } from "@/components/brand";
import { SELECT_PACKAGE_EVENT } from "@/components/pricing";
import { SeasonSticker } from "@/components/brand";
import type { Season } from "@/lib/seasons";

type ContactData = {
  email?: string;
  whatsapp?: string;
  socialLinks?: { platform: string; url: string; icon: string }[];
  /** Package names for the "which package" field. */
  packages?: string[];
};

type Status = "idle" | "sending" | "success" | "error";

const FALLBACK_EMAIL = "berrydeniz0@gmail.com";
const FALLBACK_WHATSAPP = "+201150153088";
const NOT_SURE = "لسه مش متأكد";

// "+201150153088" -> "01150153088" (local Egyptian format for display)
function displayPhone(raw: string) {
  const digits = raw.replace(/[^\d+]/g, "");
  return digits.startsWith("+20") ? `0${digits.slice(3)}` : digits;
}

// Journal-page fields: ruled line under the text, no box.
const fieldClass =
  "mt-1 w-full border-0 border-b-2 border-ink bg-transparent px-0 py-2 text-base text-ink placeholder:text-ink-muted/70 focus:border-coral-deep focus:ring-0";

/** Blush page with the form as a ruled sheet from her reading journal. */
export function Contact({ data, season = null }: { data?: ContactData; season?: Season | null }) {
  const container = useRef<HTMLElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [selectedPackage, setSelectedPackage] = useState(NOT_SURE);

  const socialLinks = data?.socialLinks ?? fallbackSettings.socialLinks;
  const email = data?.email || FALLBACK_EMAIL;
  const whatsapp = data?.whatsapp || FALLBACK_WHATSAPP;
  const packages = data?.packages ?? [];

  useGSAP(() => {
    stickIn(container, "[data-stick]");
    fadeIn(container, "[data-fade]");
    drawDoodles(container);
  }, { scope: container });

  // "اطلب الباقة" in the pricing section preselects that package here.
  useEffect(() => {
    const onSelect = (e: Event) => {
      const name = (e as CustomEvent<string>).detail;
      if (typeof name === "string" && name) setSelectedPackage(name);
    };
    window.addEventListener(SELECT_PACKAGE_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_PACKAGE_EVENT, onSelect);
  }, []);

  const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const el = form.current;
    if (!el) return;

    // Honeypot: real visitors never see or fill this field.
    if ((new FormData(el).get("company_website") as string)?.trim()) {
      setStatus("success");
      el.reset();
      return;
    }

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
    if (!serviceId || !templateId || !publicKey) {
      console.error("[contact] EmailJS environment variables are missing");
      setStatus("error");
      return;
    }

    setStatus("sending");
    try {
      await emailjs.sendForm(serviceId, templateId, el, { publicKey });
      setStatus("success");
      el.reset();
      setSelectedPackage(NOT_SURE);
    } catch (error) {
      console.error("[contact] send failed", error);
      setStatus("error");
    }
  };

  return (
    <section id="contact" ref={container} className="section-space bg-blush">
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <span className="inline-flex items-center gap-3">
            <WashiTape as="h2" data-stick>تواصل معي</WashiTape>
            {season && <SeasonSticker season={season} className="h-12 w-12" />}
          </span>
          <p data-fade className="mt-6 max-w-[30rem] text-[1.0625rem] leading-8 text-ink">
            عندك رواية جديدة، أو حملة لدار نشر، أو أي فكرة عن الكتب؟ ابعتلي وهرد عليك في أقرب وقت.
          </p>

          <div data-fade className="mt-10 space-y-8">
            <div>
              <p className="text-sm font-semibold text-ink-muted">البريد الإلكتروني</p>
              <a
                href={`mailto:${email}`}
                className="mt-1 inline-block break-all font-display text-[1.75rem] leading-tight text-ink underline decoration-coral-deep decoration-2 underline-offset-[0.3em] hover:decoration-[3px] sm:text-[2rem]"
              >
                <bdi>{email}</bdi>
              </a>
            </div>

            <BrandButton asChild size="lg">
              <a href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer">
                <MessageCircle aria-hidden="true" className="h-5 w-5" />
                واتساب <bdi dir="ltr">{displayPhone(whatsapp)}</bdi>
              </a>
            </BrandButton>

            {socialLinks.length > 0 && (
              <div>
                <p className="text-sm font-semibold text-ink-muted">تابعني</p>
                <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-1">
                  {socialLinks.map((social) => (
                    <li key={social.url}>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center font-semibold text-ink underline decoration-transparent decoration-2 underline-offset-[0.3em] transition-[text-decoration-color] duration-200 hover:decoration-coral-deep"
                      >
                        {social.platform}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="relative lg:col-span-7">
          <Doodle name="loop-arrow" className="absolute -top-12 start-6 hidden h-14 w-24 text-coral-deep sm:block" flip />
          <form
            ref={form}
            onSubmit={sendEmail}
            data-stick
            className="relative rounded-card bg-paper-raised p-6 shadow-brand-card sm:p-10 lg:[rotate:0.5deg]"
          >
            <h3 className="font-display text-[1.75rem] leading-tight text-ink">ابعتلي رسالة</h3>
            <div className="mt-6 grid gap-7 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="text-sm font-semibold text-ink-muted">
                  الاسم
                </label>
                <input id="contact-name" type="text" name="name" required maxLength={100} autoComplete="name" className={fieldClass} />
              </div>
              <div>
                <label htmlFor="contact-email" className="text-sm font-semibold text-ink-muted">
                  البريد الإلكتروني
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  required
                  maxLength={200}
                  autoComplete="email"
                  dir="ltr"
                  className={`${fieldClass} text-start`}
                />
              </div>
              {packages.length > 0 && (
                <div className="sm:col-span-2">
                  <label htmlFor="contact-package" className="text-sm font-semibold text-ink-muted">
                    الباقة اللي تهمك
                  </label>
                  <select
                    id="contact-package"
                    name="package"
                    value={selectedPackage}
                    onChange={(e) => setSelectedPackage(e.target.value)}
                    className={fieldClass}
                  >
                    <option value={NOT_SURE}>{NOT_SURE}</option>
                    {packages.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
              )}
              <div className="sm:col-span-2">
                <label htmlFor="contact-message" className="text-sm font-semibold text-ink-muted">
                  رسالتك
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  maxLength={3000}
                  className={`${fieldClass} resize-y bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_31px,rgb(var(--c-line))_31px,rgb(var(--c-line))_32px)] leading-8`}
                />
              </div>
              {/* Honeypot (spam bots fill every field) */}
              <div aria-hidden="true" className="absolute -start-[9999px] h-px w-px overflow-hidden">
                <label htmlFor="contact-company">Company website</label>
                <input id="contact-company" type="text" name="company_website" tabIndex={-1} autoComplete="off" />
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <BrandButton type="submit" size="lg" disabled={status === "sending"}>
                {status === "sending" ? "جاري الإرسال…" : "ابعت الرسالة"}
              </BrandButton>
              <p role="status" aria-live="polite" className="text-[0.9375rem]">
                {status === "success" && (
                  <span className="font-semibold text-clover-deep">وصلت رسالتك، شكرًا! هرد عليك قريب.</span>
                )}
                {status === "error" && (
                  <span className="font-semibold text-bow">
                    الرسالة ما اتبعتتش. جرّب تاني أو ابعتلي مباشرة على{" "}
                    <a href={`mailto:${email}`} className="underline underline-offset-4">
                      الإيميل
                    </a>
                    .
                  </span>
                )}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
