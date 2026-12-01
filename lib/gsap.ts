import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/*
 * Motion system.
 *
 * - One signature moment: the hero picture "opens" and the headline rises
 *   out of a mask. Other sections get different, quieter treatments (or
 *   none) instead of one identical fade-up everywhere.
 * - Everything runs once. Content is never re-hidden on scroll, and it is
 *   fully visible without JS (states are only set from script).
 * - prefers-reduced-motion: no travel, clip or scale — the page is simply
 *   shown (the hero is not pre-hidden in CSS for these users either).
 *
 * Easing: expo.out ≈ cubic-bezier(0.16, 1, 0.3, 1); power4.out ≈
 * cubic-bezier(0.22, 1, 0.36, 1) — the --ease-expo / --ease-out tokens.
 */

const MOTION_OK = "(prefers-reduced-motion: no-preference)";
const REVEAL_START = "top 88%";

type Scope = React.RefObject<HTMLElement | null>;

function within(scope: Scope, selector: string) {
  return scope.current
    ? Array.from(scope.current.querySelectorAll<HTMLElement>(selector))
    : [];
}

/**
 * Signature hero intro (the one orchestrated moment on the page):
 * headline rises, the photo is "stuck" onto the wall, then the doodles are
 * drawn and the rest fades in. Targets elements marked with data-hero="…".
 * No clipping masks: Lalezar's tall Arabic glyphs must never be cut.
 */
export function heroIntro(scope: Scope) {
  const mm = gsap.matchMedia();
  mm.add(MOTION_OK, () => {
    const q = (name: string) => within(scope, `[data-hero="${name}"]`);
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

    tl.fromTo(q("headline"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.9 }, 0)
      .fromTo(
        q("image"),
        { opacity: 0, scale: 1.12 },
        { opacity: 1, scale: 1, duration: 0.7, ease: "back.out(1.6)", clearProps: "scale" },
        0.2,
      )
      .fromTo(
        [...q("sub"), ...q("actions"), ...q("social")],
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: "power4.out" },
        0.4,
      );

    const paths = within(scope, '[data-hero="doodles"] path');
    if (paths.length) {
      tl.set(q("doodles"), { opacity: 1 }, 0);
      drawPaths(tl, paths, 0.75);
    }
  });
  return mm;
}

/** Animate SVG strokes from nothing to fully drawn. */
function drawPaths(tl: gsap.core.Timeline, paths: HTMLElement[], at: number) {
  paths.forEach((p) => {
    const len = (p as unknown as SVGGeometryElement).getTotalLength?.() ?? 0;
    if (!len) return;
    gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
  });
  tl.to(paths, { strokeDashoffset: 0, duration: 0.9, stagger: 0.12, ease: "power2.inOut", clearProps: "strokeDasharray,strokeDashoffset" }, at);
}

/** Doodles inside the scope draw themselves once, when they scroll into view. */
export function drawDoodles(scope: Scope, selector = "svg[data-doodle]") {
  const mm = gsap.matchMedia();
  mm.add(MOTION_OK, () => {
    within(scope, selector).forEach((svg) => {
      const paths = Array.from(svg.querySelectorAll<HTMLElement>("path"));
      if (!paths.length) return;
      const tl = gsap.timeline({ paused: true });
      drawPaths(tl, paths, 0);
      ScrollTrigger.create({ trigger: svg, start: REVEAL_START, once: true, onEnter: () => tl.play() });
    });
  });
  return mm;
}

/**
 * Stickers, tape and cards land like something pressed onto the page:
 * a quick scale-down with a little overshoot.
 *
 * The scale runs on the Web Animations API, not GSAP: GSAP writes
 * `rotate: none` inline whenever it animates a transform, which wiped the
 * hand-placed tilts (tape, stickers, cards). WAAPI animates the individual
 * `scale` property, which composes with CSS `rotate`. GSAP only toggles
 * opacity here, which leaves transforms alone.
 */
export function stickIn(scope: Scope, selector: string, { stagger = 0.08 } = {}) {
  const mm = gsap.matchMedia();
  mm.add(MOTION_OK, () => {
    const items = within(scope, selector);
    if (!items.length) return;
    gsap.set(items, { opacity: 0 });
    const triggers = ScrollTrigger.batch(items, {
      start: REVEAL_START,
      once: true,
      onEnter: (batch) => {
        gsap.set(batch, { opacity: 1 });
        (batch as HTMLElement[]).forEach((el, i) => {
          el.animate?.(
            [
              { opacity: 0, scale: "1.06" },
              { opacity: 1, scale: "1" },
            ],
            {
              duration: 550,
              delay: i * stagger * 1000,
              easing: "cubic-bezier(0.34, 1.56, 0.64, 1)", // back-out overshoot
              fill: "backwards",
            },
          );
        });
      },
    });
    return () => {
      triggers.forEach((t) => t.kill());
      gsap.set(items, { clearProps: "opacity" });
    };
  });
  return mm;
}

/** List items rise into place as a group, once, staggered ~70ms. */
export function revealList(
  scope: Scope,
  selector: string,
  { y = 20, stagger = 0.07 }: { y?: number; stagger?: number } = {},
) {
  const mm = gsap.matchMedia();
  mm.add(MOTION_OK, () => {
    const items = within(scope, selector);
    if (!items.length) return;
    gsap.set(items, { opacity: 0, y });
    ScrollTrigger.batch(items, {
      start: REVEAL_START,
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger,
          ease: "power4.out",
          overwrite: true,
        }),
    });
  });
  return mm;
}

/** Pictures/videos open with a vertical wipe, once. */
export function revealFrames(scope: Scope, selector: string) {
  const mm = gsap.matchMedia();
  mm.add(MOTION_OK, () => {
    const frames = within(scope, selector);
    if (!frames.length) return;
    gsap.set(frames, { clipPath: "inset(100% 0% 0% 0%)" });
    ScrollTrigger.batch(frames, {
      start: REVEAL_START,
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, {
          clipPath: "inset(0% 0% 0% 0%)",
          clearProps: "clipPath",
          duration: 1.1,
          stagger: 0.1,
          ease: "expo.out",
          overwrite: true,
        }),
    });
  });
  return mm;
}

/** Plain opacity fade for text blocks — no travel. */
export function fadeIn(scope: Scope, selector: string) {
  const mm = gsap.matchMedia();
  mm.add(MOTION_OK, () => {
    const els = within(scope, selector);
    if (!els.length) return;
    gsap.set(els, { opacity: 0 });
    ScrollTrigger.batch(els, {
      start: REVEAL_START,
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, { opacity: 1, duration: 0.9, ease: "power2.out", overwrite: true }),
    });
  });
  return mm;
}
