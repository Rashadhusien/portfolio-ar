"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { Check } from "lucide-react";
import { stickIn } from "@/lib/gsap";
import { pricing as fallbackPricing } from "@/lib/data";
import { cn } from "@/lib/utils";
import { BowMark, BrandButton, WashiTape } from "@/components/brand";
import { SeasonSticker } from "@/components/brand";
import type { Season } from "@/lib/seasons";

type PricingData = {
  title: string;
  note?: string;
  packages: {
    id: string;
    name: string;
    description: string;
    price: number;
    features: string[];
    highlighted: boolean;
  }[];
};

const priceFormat = new Intl.NumberFormat("en-US");

/** Fired when a package's button is used, so the contact form preselects it. */
export const SELECT_PACKAGE_EVENT = "bwa:select-package";

/** Journal cards; the popular package gets the bow and the mustard tape. */
export function Pricing({ data, season = null }: { data?: PricingData; season?: Season | null }) {
  const container = useRef<HTMLElement>(null);
  const { title, packages, note } = data ?? fallbackPricing;

  useGSAP(() => {
    stickIn(container, "[data-stick]", { stagger: 0.1 });
  }, { scope: container });

  const choose = (name: string) => {
    window.dispatchEvent(new CustomEvent(SELECT_PACKAGE_EVENT, { detail: name }));
  };

  return (
    <section id="pricing" ref={container} className="section-space bg-paper">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <span className="inline-flex items-center gap-3">
            <WashiTape as="h2" data-stick>{title}</WashiTape>
            {season && <SeasonSticker season={season} className="h-12 w-12" />}
          </span>
          {note && <p className="max-w-[34rem] text-[1.0625rem] leading-8 text-ink-muted">{note}</p>}
        </div>

        <ul className="mt-16 grid items-start gap-10 md:grid-cols-3 md:gap-6">
          {packages.map((pkg) => (
            <li
              key={pkg.id}
              data-stick
              className={cn(
                "relative flex h-full flex-col rounded-card bg-paper-raised p-7 pt-9 sm:p-8 sm:pt-10",
                pkg.highlighted ? "border-2 border-ink shadow-brand-card" : "border border-line",
              )}
            >
              {pkg.highlighted && (
                <>
                  <WashiTape variant="mustard" className="absolute -top-5 start-5 text-lg sm:text-xl">
                    الأكثر طلبًا
                  </WashiTape>
                  <BowMark className="absolute -top-6 end-5 h-12 w-12 drop-shadow-[0_2px_0_rgb(255_253_248)]" />
                </>
              )}

              <h3 className="font-display text-[1.6rem] leading-tight text-ink">{pkg.name}</h3>
              <p className="mt-1 text-[0.9375rem] leading-7 text-ink-muted">{pkg.description}</p>

              <p className="mt-6 flex items-baseline gap-2">
                <bdi className="font-display text-[3.25rem] leading-none text-ink">{priceFormat.format(pkg.price)}</bdi>
                <span className="text-ink-muted">جنيه</span>
              </p>

              <ul className="mt-6 grid gap-2.5 border-t border-dashed border-line pt-6">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-[0.9375rem] leading-7 text-ink">
                    <Check aria-hidden="true" className="mt-1.5 h-4 w-4 shrink-0 text-clover-deep" strokeWidth={2.5} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-8">
                <BrandButton asChild variant={pkg.highlighted ? "primary" : "secondary"} className="w-full">
                  <a href="#contact" onClick={() => choose(pkg.name)}>
                    اطلب الباقة
                    <span className="sr-only">: {pkg.name}</span>
                  </a>
                </BrandButton>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
