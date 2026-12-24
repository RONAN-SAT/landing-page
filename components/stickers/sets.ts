import type { StickerSet } from "./Sticker";

// Sticker sets, one per screen. A set has:
//   hero:  stickers around the hero headline (render <HeroStickers/>)
//   slots: stickers for named <StickerSlot name="…"/>s further down the page
// Each placement is Tailwind classes for position/size plus tilt and motion.
// Desktop hero stickers are placed from the page centre (calc(50% ± …)) so
// they ring the headline at any width instead of hugging the screen edges.

export const daNangStickers: StickerSet = {
  hero: [
    // ≥1280px: a loose ring around the headline, buttons and stats.
    {
      id: "dragonBridge",
      className: "hidden xl:block top-[8.5rem] left-[calc(50%-36rem)] w-64",
      rotate: -7,
      drift: 140,
      bob: 5.5,
    },
    {
      id: "dragonHead",
      className: "hidden xl:block top-[7rem] left-[calc(50%+26rem)] w-40",
      rotate: 9,
      drift: 220,
      bob: 6.2,
    },
    {
      id: "goldenHand",
      className: "hidden xl:block top-[20rem] left-[calc(50%-40rem)] w-60",
      rotate: 5,
      drift: 260,
      bob: 6.8,
    },
    {
      id: "cathedral",
      className: "hidden xl:block top-[19rem] left-[calc(50%+30rem)] w-32",
      rotate: -5,
      drift: 180,
      bob: 7.2,
    },
    {
      id: "ladyBuddha",
      className: "hidden xl:block top-[33rem] left-[calc(50%-29rem)] w-24",
      rotate: -9,
      drift: 120,
      bob: 6,
    },
    {
      id: "cableCar",
      className: "hidden xl:block top-[34rem] left-[calc(50%+21rem)] w-28",
      rotate: 11,
      drift: 160,
      bob: 5.2,
    },
    // Tablet (768–1279px): beside the subtitle and buttons.
    {
      id: "cathedral",
      className: "hidden md:block xl:hidden top-[31rem] left-6 w-20",
      rotate: 7,
      drift: 120,
    },
    {
      id: "dragonHead",
      className: "hidden md:block xl:hidden top-[30rem] right-6 w-24",
      rotate: -8,
      drift: 160,
    },
    // Phone: two small ones beside the narrow headline lines.
    {
      id: "cathedral",
      className: "md:hidden top-[19rem] left-2 w-12",
      rotate: 7,
      drift: 80,
    },
    {
      id: "dragonHead",
      className: "md:hidden top-[19.5rem] right-2 w-14",
      rotate: -8,
      drift: 100,
    },
  ],
  // Below the hero: ≥1024px only, tucked beside headings or overlapping a
  // card corner, alternating sides at varied heights, sizes and tilts.
  slots: {
    whyNow: [
      {
        id: "dragonCarp",
        className: "hidden lg:block top-14 right-[6%] w-36 xl:w-40",
        rotate: 8,
        drift: 160,
      },
    ],
    scoreLadder: [
      {
        id: "miQuang",
        className: "hidden lg:block -bottom-10 right-[3%] w-40 xl:w-48",
        rotate: 12,
        drift: 200,
      },
    ],
    local: [
      {
        id: "haiVanGate",
        className: "hidden xl:block top-[28%] -left-28 w-40",
        rotate: 7,
        drift: 140,
      },
    ],
    tuition: [
      {
        id: "coracle",
        className: "hidden lg:block top-8 right-[10%] w-52 xl:w-60",
        rotate: -9,
        drift: 220,
      },
    ],
    realExam: [
      {
        id: "xaLoiTower",
        className: "hidden lg:block -top-2 right-[7%] w-36 xl:w-40",
        rotate: 6,
        drift: 180,
      },
    ],
    teacher: [
      {
        id: "ganesha",
        className: "hidden xl:block top-[38%] -left-36 w-36",
        rotate: -8,
        drift: 200,
      },
    ],
    howItWorks: [
      {
        id: "hanRiverBridge",
        className: "hidden lg:block top-2 right-[5%] w-72 xl:w-80",
        rotate: 5,
        drift: 140,
      },
    ],
    enroll: [
      {
        id: "thuanPhuoc",
        className: "hidden lg:block top-4 left-[calc(50%-35rem)] w-64 xl:w-72",
        rotate: -8,
        drift: 160,
      },
    ],
  },
};
