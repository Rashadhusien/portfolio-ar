"use client";

import { useRef } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { drawDoodles, stickIn } from "@/lib/gsap";
import { services as fallbackServices } from "@/lib/data";
import { resolveServiceIcon } from "@/lib/service-icons";
import { Doodle, WashiTape } from "@/components/brand";
import { SeasonSticker } from "@/components/brand";
import type { Season } from "@/lib/seasons";

type ServicesData = {
  title: string;
  items: { id: string; name: string; description: string; icon: string }[];
};

/** Paper cards, each illustrated with a doodle instead of an icon. */
export function Services({ data, season = null }: { data?: ServicesData; season?: Season | null }) {
  const container = useRef<HTMLElement>(null);
  const { title, items } = data ?? fallbackServices;

  useGSAP(() => {
    stickIn(container, "[data-stick]");
    drawDoodles(container);
  }, { scope: container });

  return (
    <section id="services" ref={container} className="section-space border-t-[3px] border-walnut bg-paper">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <span className="inline-flex items-center gap-3">
            <WashiTape as="h2" variant="mustard" data-stick>
            {title}
          </WashiTape>
            {season && <SeasonSticker season={season} className="h-12 w-12" />}
          </span>
          <p className="max-w-[30rem] text-[1.0625rem] leading-8 text-ink-muted">
            عندك فكرة مختلفة لكتابك أو لدار النشر؟{" "}
            <Link href="#contact" className="font-semibold text-coral-deep underline underline-offset-4 hover:decoration-2">
              ابعتلي
            </Link>{" "}
            ونعمل خدمة على مقاسك.
          </p>
        </div>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2">
          {items.map((service) => (
            <li
              key={service.id}
              data-stick
              className="flex gap-5 rounded-card border border-line bg-paper-raised p-6 shadow-brand-card sm:p-7"
            >
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-blush">
                <Doodle name={resolveServiceIcon(service.icon)} className="h-10 w-10" />
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-[1.6rem] leading-tight text-ink">{service.name}</h3>
                <p className="mt-2 text-[1.0625rem] leading-8 text-ink-muted">{service.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
