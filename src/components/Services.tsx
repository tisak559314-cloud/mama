"use client";

import type { CSSProperties } from "react";
import Image, { type StaticImageData } from "next/image";
import { useLang } from "@/lib/i18n";
import { CATEGORIES, type CategoryKey } from "@/lib/services";
import { useStore } from "@/lib/store";
import { PHOTOS } from "@/lib/content";
import { countLabel, minPriceLabel } from "@/lib/site";
import { ArrowDot, card, inner, Reveal, Title, TONE, type Tone } from "./ui";

/** One colour per category, shared with the price list. */
export const CAT_TONE: Record<CategoryKey, Tone> = {
  cleansing: "purple",
  pigment: "yellow",
  laser: "blue",
  peels: "green",
  care: "violet",
  hardware: "orange",
  massage: "glacier",
  training: "black",
};

// Bento by importance: one large tile, two medium, four small.
const LAYOUT: { key: CategoryKey; size: "l" | "m" | "s"; photo?: StaticImageData; pos?: string; tilt?: number; cls: string }[] = [
  { key: "cleansing", size: "l", photo: PHOTOS.facial, pos: "50% 45%", tilt: 5, cls: "col-span-2 lg:col-span-6 lg:row-span-2" },
  { key: "pigment", size: "m", photo: PHOTOS.remover, pos: "50% 30%", tilt: -4, cls: "max-sm:col-span-2 lg:col-span-6" },
  { key: "laser", size: "m", photo: PHOTOS.laser, pos: "50% 30%", tilt: 4, cls: "max-sm:col-span-2 lg:col-span-6" },
  { key: "peels", size: "s", cls: "max-[359px]:col-span-2 lg:col-span-3" },
  { key: "care", size: "s", cls: "max-[359px]:col-span-2 lg:col-span-3" },
  { key: "hardware", size: "s", cls: "max-[359px]:col-span-2 lg:col-span-3" },
  { key: "massage", size: "s", cls: "max-[359px]:col-span-2 lg:col-span-3" },
];

const MIN_H = { l: "min-h-[27rem] lg:min-h-[36rem]", m: "min-h-[23rem] lg:min-h-[17.5rem]", s: "sm:min-h-[16rem]" };
const HEAD = { l: "d-ml", m: "d-m lg:max-xl:text-[2.5rem]", s: "d-s max-sm:text-[1.5rem]" };
const PHOTO = {
  l: "right-[6%] top-[5.5rem] w-[40%] lg:top-[10%]",
  m: "right-[5.75rem] top-6 w-[34%] lg:w-[23%]",
  s: "",
};

export default function Services({ onPickCategory }: { onPickCategory: (key: string) => void }) {
  const { t, lang } = useLang();
  const { services } = useStore();

  const pick = (key: string) => {
    onPickCategory(key);
    document.getElementById("prices")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className={`${card} bg-white`}>
      <div className={inner}>
        <Title text={t.services.title} />

        <div className="mt-10 grid grid-cols-2 gap-2 sm:mt-14 sm:gap-3 lg:grid-cols-12">
          {LAYOUT.map((tile, i) => {
            const cat = CATEGORIES.find((c) => c.key === tile.key)!;
            const items = services.filter((s) => s.category === tile.key);
            if (!items.length) return null;
            const min = Math.min(...items.map((s) => s.price_from));
            const name = lang === "ru" ? cat.ru : cat.uz;

            return (
              <Reveal key={tile.key} delay={i * 60} className={tile.cls}>
                <button onClick={() => pick(tile.key)} className={`group tile lift relative flex h-full w-full flex-col overflow-hidden p-4 text-left sm:p-7 ${MIN_H[tile.size]} ${TONE[CAT_TONE[tile.key]]}`}>
                  <span className="flex w-full items-start justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-[0.875rem] border-2 border-ink bg-white text-ink sm:h-12 sm:w-12">
                      <cat.icon className="h-5 w-5" strokeWidth={2.25} />
                    </span>
                    <ArrowDot />
                  </span>

                  {tile.photo && (
                    <span className={`photo absolute aspect-[3/4] ${PHOTO[tile.size]}`} style={{ "--tilt": `${tile.tilt}deg` } as CSSProperties}>
                      <Image
                        src={tile.photo}
                        alt=""
                        fill
                        placeholder="blur"
                        sizes="(min-width: 1024px) 280px, 40vw"
                        className="object-cover"
                        style={{ objectPosition: tile.pos }}
                      />
                    </span>
                  )}

                  <span className={`relative mt-auto block pt-6 sm:pt-8 ${tile.size === "m" ? "lg:max-w-[56%]" : tile.size === "l" ? "lg:max-w-[70%]" : ""}`}>
                    <span className={`d ${HEAD[tile.size]} block text-balance`}>{name}</span>
                    <span className="mt-3 block text-sm font-semibold leading-snug sm:text-[15px]">{lang === "ru" ? cat.descRu : cat.descUz}</span>
                    <span className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
                      <span className="whitespace-nowrap rounded-full border-2 border-ink bg-white px-2.5 py-1.5 text-[13px] font-extrabold tabular-nums text-ink sm:px-3 sm:text-sm">{minPriceLabel(min, lang)}</span>
                      <span className="text-sm font-bold">{countLabel(items.length, lang)}</span>
                    </span>
                  </span>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
