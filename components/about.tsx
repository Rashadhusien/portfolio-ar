"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { drawDoodles, fadeIn, stickIn } from "@/lib/gsap";
import { about as fallbackAbout } from "@/lib/data";
import { Doodle, WashiTape } from "@/components/brand";
import { SeasonSticker } from "@/components/brand";
import type { Season } from "@/lib/seasons";

type AboutData = {
  title: string;
  content: string;
  features: string[];
  stats: { title: string; description: { followers: string } }[];
};

// Alternate small tilts so the follower stickers look hand-placed.
const TILTS = ["-1.5deg", "1deg", "-0.5deg", "1.5deg"];

/** "The journal": paper page, tape title, follower counts as stickers. */
export function About({ data, season = null }: { data?: AboutData; season?: Season | null }) {
  const container = useRef<HTMLElement>(null);
  const title = data?.title ?? fallbackAbout.title;
  const content = (data?.content ?? fallbackAbout.content).trim();
  const features = data?.features ?? fallbackAbout.features;
  const stats = data?.stats ?? fallbackAbout.stats;

  useGSAP(() => {
    stickIn(container, "[data-stick]");
    fadeIn(container, "[data-fade]");
    drawDoodles(container);
  }, { scope: container });

  return (
    <section id="about" ref={container} className="section-space bg-paper">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <span className="inline-flex items-center gap-3">
            <WashiTape as="h2" data-stick>{title}</WashiTape>
            {season && <SeasonSticker season={season} className="h-12 w-12" />}
          </span>
          <Doodle name="open-book" className="mt-8 hidden h-16 w-20 text-walnut lg:block" />
        </div>

        <div className="lg:col-span-8">
          <p data-fade className="type-body measure whitespace-pre-line text-ink">
            {content}
          </p>

          {features.length > 0 && (
            <div data-fade className="mt-12">
              <h3 className="font-display text-[1.75rem] leading-tight text-ink">ما الذي أقدمه</h3>
              <ul className="mt-5 grid gap-x-10 gap-y-4 sm:grid-cols-2">
                {features.map((item) => (
                  <li key={item} className="type-body flex gap-3">
                    <Doodle name="sparkle" tone="coral" className="mt-[0.35em] h-5 w-5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {stats.length > 0 && (
            <div className="mt-14">
              <h3 className="font-display text-[1.75rem] leading-tight text-ink">جمهوري على المنصات</h3>
              <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
                {stats.map((item, i) => (
                  <div
                    key={item.title}
                    data-stick
                    className="rounded-card border-2 border-ink bg-paper-raised px-5 py-4 shadow-sticker"
                    style={{ rotate: TILTS[i % TILTS.length] }}
                  >
                    <dt className="text-sm font-semibold text-ink-muted">{item.title}</dt>
                    <dd className="mt-1 flex items-baseline gap-2">
                      <bdi className="font-display text-[2.25rem] leading-none text-coral-deep">
                        {item.description.followers}
                      </bdi>
                      <span className="text-sm text-ink-muted">متابع</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
