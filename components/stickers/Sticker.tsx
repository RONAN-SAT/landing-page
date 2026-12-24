"use client";

import { createContext, useContext, useRef } from "react";
import type { CSSProperties } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import clsx from "clsx";
import { stickerArt, type StickerId } from "./library";

// One sticker on the page. Position and size come from Tailwind classes
// (usually `absolute` offsets + a width); everything else is optional.
export type StickerPlacement = {
  id: StickerId;
  className: string;
  style?: CSSProperties;
  /** Resting tilt in degrees. */
  rotate?: number;
  /** Total parallax travel in px while scrolling. Bigger = feels closer. */
  drift?: number;
  /** Seconds for one idle bob up and down. */
  bob?: number;
};

type Mode = "hero" | "scroll";

export function FloatingSticker({
  placement,
  index = 0,
  mode = "scroll",
  delay = 0.1,
}: {
  placement: StickerPlacement;
  index?: number;
  /** "hero": starts at its spot and drifts up as the page scrolls away.
   *  "scroll": drifts across its pass through the viewport. */
  mode?: Mode;
  delay?: number;
}) {
  const { id, className, style, rotate = 0, drift = 160, bob = 6 } = placement;
  const art = stickerArt[id];
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const raw = useTransform(() =>
    mode === "hero" ? Math.min(scrollY.get() / 900, 1) : scrollYProgress.get(),
  );
  const progress = useSpring(raw, { stiffness: 120, damping: 30 });
  const y = useTransform(
    progress,
    [0, 1],
    mode === "hero" ? [0, -drift] : [drift / 2, -drift / 2],
  );
  // Alternate spin direction so neighbours don't turn in lockstep.
  const dir = index % 2 === 0 ? 1 : -1;
  const spin = useTransform(
    progress,
    [0, 1],
    mode === "hero" ? [0, 10 * dir] : [-6 * dir, 6 * dir],
  );

  return (
    <motion.div
      ref={ref}
      className={clsx("absolute pointer-events-auto", className)}
      style={{
        ...style,
        cursor: "grab",
        touchAction: "none",
        ...(reduceMotion ? {} : { y, rotate: spin }),
      }}
      initial={{ opacity: 0, scale: 0.6 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ type: "spring", bounce: 0.45, delay }}
      drag
      dragSnapToOrigin
      whileHover={{ scale: 1.08 }}
      whileDrag={{ scale: 1.12, cursor: "grabbing" }}
    >
      <motion.div
        style={{ rotate }}
        animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
        transition={{
          duration: bob,
          repeat: Infinity,
          ease: "easeInOut",
          delay: index * 0.37,
        }}
      >
        <Image
          src={art.src}
          alt=""
          width={art.width}
          height={art.height}
          draggable={false}
          className="w-full h-auto select-none [filter:drop-shadow(3px_3px_0_rgba(15,14,14,0.22))]"
        />
      </motion.div>
    </motion.div>
  );
}

/** A layer of stickers filling its nearest `relative` parent. */
export function StickerField({
  placements,
  mode = "scroll",
  className,
  baseDelay = 0.25,
}: {
  placements: readonly StickerPlacement[];
  mode?: Mode;
  className?: string;
  baseDelay?: number;
}) {
  if (placements.length === 0) return null;
  return (
    <div
      aria-hidden
      className={clsx("absolute inset-0 pointer-events-none", className)}
    >
      {placements.map((p, i) => (
        <FloatingSticker
          key={`${p.id}-${i}`}
          placement={p}
          index={i}
          mode={mode}
          delay={mode === "hero" ? baseDelay + i * 0.12 : 0.1}
        />
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Sticker sets: a page provides one set, and components drop <StickerSlot>s
// wherever stickers may appear. Swapping the set changes every slot, so the
// same layout can carry different stickers (or none) on different screens.

export type StickerSet = {
  hero?: readonly StickerPlacement[];
  slots?: Partial<Record<string, readonly StickerPlacement[]>>;
};

const StickerSetContext = createContext<StickerSet>({});

export function StickerSetProvider({
  set,
  children,
}: {
  set: StickerSet | undefined;
  children: React.ReactNode;
}) {
  return (
    <StickerSetContext.Provider value={set ?? {}}>
      {children}
    </StickerSetContext.Provider>
  );
}

export function useStickerSet() {
  return useContext(StickerSetContext);
}

/** Hero stickers from the current set. Place inside the hero `<section>`. */
export function HeroStickers({ className }: { className?: string }) {
  const { hero = [] } = useStickerSet();
  return <StickerField placements={hero} mode="hero" className={className} />;
}

/** Named slot. Renders that slot's stickers from the current set, if any.
 *  The parent must be `relative`. */
export function StickerSlot({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const placements = useStickerSet().slots?.[name] ?? [];
  return (
    <StickerField
      placements={placements}
      className={clsx("z-20", className)}
    />
  );
}

/** Attribution for every sticker used by a set. Required by the CC BY-SA
 *  licences of most source photos. */
export function StickerCredits({ set }: { set: StickerSet }) {
  const ids = [
    ...new Set(
      [...(set.hero ?? []), ...Object.values(set.slots ?? {}).flat()]
        .filter((p): p is StickerPlacement => Boolean(p))
        .map((p) => p.id),
    ),
  ];
  if (ids.length === 0) return null;
  return (
    <p className="px-6 pb-6 max-w-5xl mx-auto text-center text-xs text-[#0f0e0e]/50">
      Ảnh sticker từ Wikimedia Commons, đã tách nền và chỉnh màu:{" "}
      {ids.map((id, i) => {
        const a = stickerArt[id];
        return (
          <span key={id}>
            <a
              href={a.credit.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-[#0f0e0e]"
            >
              {a.alt}
            </a>{" "}
            ({a.credit.author}, {a.credit.license})
            {i < ids.length - 1 ? " · " : "."}
          </span>
        );
      })}
    </p>
  );
}
