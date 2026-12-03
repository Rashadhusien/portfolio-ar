"use client";

import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { ArrowUpLeft, Pause, Play } from "lucide-react";
import { stickIn } from "@/lib/gsap";
import { portfolio as fallbackPortfolio, TIKTOK } from "@/lib/data";
import { optimizedVideoUrl, videoPosterUrl } from "@/lib/cloudinary-url";
import { BrandButton, Shelf, StickerTitle, VideoCover } from "@/components/brand";
import { SeasonSticker } from "@/components/brand";
import type { Season } from "@/lib/seasons";

type Work = { id: string; title: string; video: { url: string; alt: string }; link: string };

function videoType(url: string) {
  const ext = url.split("?")[0].split(".").pop()?.toLowerCase();
  if (ext === "webm") return "video/webm";
  if (ext === "mov") return "video/quicktime";
  return "video/mp4";
}

/**
 * One reel as a 9:16 video cover. The video plays only while it is mostly on
 * screen, downloads nothing until then, and always has a pause control.
 * With reduced motion it never autoplays.
 */
function WorkReel({ work }: { work: Work }) {
  const poster = videoPosterUrl(work.video.url);
  const src = optimizedVideoUrl(work.video.url);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const userPausedRef = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !userPausedRef.current) video.play().catch(() => {});
        else if (!entry.isIntersecting) video.pause();
      },
      { threshold: 0.6 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPausedRef.current = false;
      video.play().catch(() => {});
    } else {
      userPausedRef.current = true;
      video.pause();
    }
  };

  return (
    // Her reels already carry their title and doodles, so the cover adds
    // only the frame and the play/pause control.
    <VideoCover
      className="border-[5px] border-chalk shadow-sticker"
      controls={
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? `إيقاف ${work.title}` : `تشغيل ${work.title}`}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-ink/75 text-chalk transition-colors duration-200 hover:bg-ink"
        >
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
      }
    >
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        // With a real poster nothing needs downloading until playback starts.
        preload={poster ? "none" : "metadata"}
        poster={poster ?? undefined}
        aria-label={work.video.alt || work.title}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        {/* Without a poster, #t=0.1 makes browsers paint the first frame instead */}
        <source src={poster ? src : `${src}#t=0.1`} type={videoType(work.video.url)} />
      </video>
    </VideoCover>
  );
}

/** "The shelf" again: reels on the coral wall, ending on the walnut shelf. */
export function Portfolio({
  data,
  season = null,
}: {
  data?: { title: string; items: Work[]; moreUrl?: string };
  season?: Season | null;
}) {
  const container = useRef<HTMLElement>(null);
  const { title, items } = data ?? fallbackPortfolio;
  const moreUrl = data ? data.moreUrl : TIKTOK;

  useGSAP(() => {
    stickIn(container, "[data-stick]", { stagger: 0.12 });
  }, { scope: container });

  return (
    <section id="portfolio" ref={container} className="relative overflow-hidden bg-coral pt-[clamp(4.5rem,3rem+5vw,7.5rem)]">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <span className="inline-flex items-center gap-3">
            <StickerTitle>{title}</StickerTitle>
            {season && <SeasonSticker season={season} className="h-12 w-12" />}
          </span>
          {moreUrl && (
            <BrandButton asChild variant="on-coral">
              <a href={moreUrl} target="_blank" rel="noopener noreferrer">
                كل المراجعات على تيك توك
                <ArrowUpLeft aria-hidden="true" className="h-4 w-4" />
              </a>
            </BrandButton>
          )}
        </div>

        {/* Phones: a swipeable row (the next reel peeks in). scroll-px keeps the
            16px gutter when a card snaps; the scrollbar is hidden because the
            peek already says "swipe", and a bar across the coral looked broken. */}
        <ul className="-mx-4 mt-12 flex snap-x snap-mandatory scroll-px-4 gap-5 overflow-x-auto px-4 pb-12 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-8 sm:overflow-visible sm:px-0">
          {items.map((item, i) => (
            <li
              key={item.id}
              data-stick
              // Tilt only in the grid: inside the phone scroller it clipped corners.
              // `relative` makes the card the containing block for absolutely
              // positioned bits (the link's sr-only text). Without it they were
              // placed against the page, escaped the scroller's clipping, and
              // made the whole page scroll sideways on phones.
              className={i % 2 ? "relative w-[78%] shrink-0 snap-start sm:w-auto sm:[rotate:1deg]" : "relative w-[78%] shrink-0 snap-start sm:w-auto sm:[rotate:-1deg]"}
            >
              <WorkReel work={item} />
              <div className="mt-4 rounded-card bg-paper-raised px-4 py-3 shadow-sticker">
                <h3 className="font-display text-xl leading-snug text-ink">{item.title}</h3>
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-semibold text-coral-deep underline decoration-1 underline-offset-4 hover:decoration-2"
                  >
                    شاهد المراجعة كاملة
                    <ArrowUpLeft aria-hidden="true" className="h-4 w-4" />
                    <span className="sr-only">: {item.title}</span>
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>

      <Shelf books={30} className="h-14 sm:h-16" season={season} />
    </section>
  );
}
