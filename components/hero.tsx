"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { heroIntro } from "@/lib/gsap";
import { hero as fallbackHero } from "@/lib/data";
import {
  BrandButton,
  ChristmasTree,
  CrescentScene,
  Doodle,
  SeasonDoodle,
  SeasonHangings,
  Shelf,
  StickerTitle,
} from "@/components/brand";
import { SEASON_DECOR, type Season } from "@/lib/seasons";

type HeroData = {
  title: string;
  subtitle: string;
  ctaButtons: { text: string; href: string; variant?: string }[];
  profileImage: { url: string; alt: string };
  socialLinks?: { icon: string; platform: string; url: string }[];
};

/**
 * "The shelf": her video set as the page opener. Coral wall, her photo stuck
 * on as a die-cut sticker, chalk doodles pointing at it, the walnut shelf
 * underneath. Small text never sits directly on coral (white on coral is
 * 3.9:1), so the subtitle and links live on paper pieces.
 */
export function Hero({ data, season = null }: { data?: HeroData; season?: Season | null }) {
  const container = useRef<HTMLElement>(null);
  const { title, subtitle, ctaButtons, profileImage, socialLinks } = data ?? fallbackHero;
  const [primary, secondary] = ctaButtons;

  useGSAP(() => {
    heroIntro(container);
  }, { scope: container });

  return (
    <section id="home" ref={container} className="relative overflow-hidden bg-coral">
      {season && <SeasonHangings season={season} />}
      <div className="container-page relative z-10 grid items-end gap-10 pt-12 md:pt-16 lg:grid-cols-12 lg:gap-12 lg:pt-20">
        <div className="pb-10 lg:col-span-7 lg:pb-24">
          <StickerTitle as="h1" data-hero="headline" className="max-w-[14ch] sm:text-[4.25rem] lg:text-[5rem]">
            {title}
          </StickerTitle>

          {/* GSAP moves the wrapper; the tilt lives on the inner sticker so the
              animation can't reset it. */}
          <div data-hero="sub" className="mt-7 max-w-[34rem]">
            <p
              className="rounded-card bg-paper-raised px-5 py-4 text-lg leading-8 text-ink shadow-sticker"
              style={{ rotate: "-0.75deg" }}
            >
              {subtitle}
            </p>
          </div>

          <div data-hero="actions" className="mt-8 flex flex-wrap items-center gap-3">
            {primary && (
              <BrandButton asChild size="lg" variant="secondary">
                <Link href={primary.href}>{primary.text}</Link>
              </BrandButton>
            )}
            {secondary && (
              <BrandButton asChild size="lg" variant="on-coral">
                <Link href={secondary.href}>{secondary.text}</Link>
              </BrandButton>
            )}
          </div>

          {socialLinks && socialLinks.length > 0 && (
            <ul data-hero="social" aria-label="تابعني على" className="mt-8 flex flex-wrap items-center gap-2">
              {socialLinks.map(({ icon, platform, url }) => (
                <li key={url}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-paper-raised/95 px-4 text-[0.9375rem] font-semibold text-ink shadow-sticker transition-transform duration-150 hover:-translate-y-px motion-reduce:hover:translate-y-0"
                  >
                    <Image src={icon} alt="" width={18} height={18} className="h-[18px] w-[18px] rounded-[4px]" />
                    {platform}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="relative mx-auto w-full max-w-[22rem] sm:max-w-[25rem] lg:col-span-5 lg:max-w-none">
          {/* Doodles drawn around the photo (decorative). */}
          <div data-hero="doodles" aria-hidden="true">
            {/* In a season its doodles replace the sparkle and the heart. In
                Ramadan the big crescent takes the sparkle's corner. */}
            {season === "ramadan" ? null : season ? (
              <SeasonDoodle
                name={SEASON_DECOR[season].heroDoodles[0]}
                tone="chalk"
                className="absolute -top-2 start-0 z-10 h-14 w-14 sm:-start-6"
              />
            ) : (
              <Doodle name="sparkle" tone="chalk" className="absolute -top-2 start-0 z-10 h-14 w-14 sm:-start-6" />
            )}
            <Doodle name="loop-arrow" tone="chalk" className="absolute -start-28 top-1/3 z-10 hidden h-16 w-28 lg:block" flip />
            {season ? (
              <SeasonDoodle
                name={SEASON_DECOR[season].heroDoodles[1]}
                tone={season === "ramadan" ? "mustard" : "chalk"}
                className="absolute -end-2 top-6 z-10 h-11 w-11 sm:-end-6"
              />
            ) : (
              <Doodle name="heart" tone="chalk" className="absolute -end-2 top-6 z-10 h-11 w-11 sm:-end-6" />
            )}
          </div>

          {/* Seasonal scene: the tree stands on the shelf beside the photo;
              the crescent hangs on the wall above its top corner. */}
          {season === "christmas" && (
            <div data-hero="doodles" aria-hidden="true" className="absolute bottom-0 -start-4 z-20 h-28 w-20 sm:-start-10 sm:h-44 sm:w-32 lg:-start-40 lg:h-64 lg:w-48">
              <ChristmasTree className="h-full w-full" />
            </div>
          )}
          {season === "ramadan" && (
            <div data-hero="doodles" aria-hidden="true" className="absolute -top-8 start-0 z-20 h-20 w-24 sm:-start-12 sm:h-28 sm:w-32 lg:-start-28 lg:-top-12 lg:h-36 lg:w-44">
              <CrescentScene className="h-full w-full" />
            </div>
          )}

          <div
            data-hero="image"
            className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[999px] border-[6px] border-b-0 border-chalk bg-blush"
          >
            <Image
              src={profileImage.url || "/hero-image.jpeg"}
              alt={profileImage.alt}
              fill
              priority
              sizes="(min-width: 1024px) 38vw, (min-width: 640px) 25rem, 22rem"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <div className="relative z-10">
        <Shelf books={28} className="h-16 sm:h-20" plank="thick" season={season} />
      </div>
    </section>
  );
}
