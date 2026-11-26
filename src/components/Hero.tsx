"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { useStore } from "@/lib/store";
import { SITE } from "@/lib/site";
import { dayParts, tashkentNow, addDays } from "@/lib/date";
import { PHOTOS } from "@/lib/content";
import { ArrowDot, Btn, label, Rich, Sticker } from "./ui";

const tilt = (deg: number, delay = 0) => ({ "--tilt": `${deg}deg`, animationDelay: `${delay}ms` }) as CSSProperties;

/** Stats from real data plus the nearest free slot (computed from actual bookings; a click prefills the form). */
function Stats() {
  const { t } = useLang();
  const { nextSlot, applySlot } = useStore();

  let slotLabel = "";
  if (nextSlot) {
    const today = tashkentNow().date;
    const p = dayParts(nextSlot.date);
    const day =
      nextSlot.date === today
        ? t.booking.today.toLowerCase()
        : nextSlot.date === addDays(today, 1)
          ? t.booking.tomorrow.toLowerCase()
          : `${p.day} ${t.months[p.month]}`;
    slotLabel = `${day}${t.hero.at ? ` ${t.hero.at}` : ","} ${nextSlot.time}`;
  }

  const stats = [
    { v: String(SITE.experienceYears), l: t.hero.stat1 },
    { v: SITE.instagramFollowers, l: t.hero.stat2 },
    { v: SITE.salon.rating, l: t.hero.stat3 },
  ];
  const hasSlot = nextSlot !== null;

  return (
    <div className={`rise tile mt-10 grid grid-cols-3 overflow-hidden bg-white ${hasSlot ? "lg:grid-cols-[1fr_1fr_1fr_1.6fr]" : ""}`} style={{ animationDelay: "700ms" }}>
      {stats.map((s, i) => (
        <div key={s.l} className={`min-w-0 px-2.5 py-4 min-[380px]:px-3 sm:px-6 sm:py-5 ${i ? "border-l-2 border-ink" : ""}`}>
          <p className="d text-[2rem] min-[380px]:text-[2.25rem] sm:text-[3.5rem] lg:text-[4rem]">{s.v}</p>
          <p className="mt-1.5 hyphens-auto text-xs font-bold leading-tight [overflow-wrap:anywhere] sm:text-sm">{s.l}</p>
        </div>
      ))}
      {hasSlot && (
        <button
          onClick={() => nextSlot && applySlot(nextSlot)}
          disabled={!nextSlot}
          className="group col-span-3 flex items-center justify-between gap-4 border-t-2 border-ink bg-green px-4 py-4 text-left transition-colors duration-200 hover:bg-yellow disabled:cursor-default disabled:hover:bg-green sm:px-6 lg:col-span-1 lg:border-l-2 lg:border-t-0"
        >
          <span className="min-w-0">
            <span className={`${label} flex items-center gap-2`}>
              <span className="relative grid h-3 w-3 place-items-center">
                <span className="absolute h-3 w-3 animate-ping rounded-full bg-ink/40" />
                <span className="h-2 w-2 rounded-full bg-ink" />
              </span>
              {nextSlot ? t.hero.nextSlot : t.hero.searching}
            </span>
            {nextSlot && <span className="d mt-2 block text-[2.25rem] sm:text-[2.75rem]">{slotLabel}</span>}
          </span>
          {nextSlot && <ArrowDot />}
        </button>
      )}
    </div>
  );
}

export default function Hero() {
  const { t, lang } = useLang();

  return (
    <section id="top" className="relative overflow-clip rounded-card bg-violet px-4 pb-4 pt-24 sm:px-7 sm:pb-7 sm:pt-28 lg:px-9 lg:pb-9">
      <h1 className="d wordmark" aria-label={`${SITE.name} — ${t.hero.role}`}>
        <span aria-hidden>DiLMadam</span>
      </h1>

      <div className="mt-8 grid items-end gap-12 lg:mt-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-10 xl:gap-16">
        <div className="rise" style={{ animationDelay: "450ms" }}>
          <p className="h-sm lg:text-[clamp(3rem,4.4vw,4.5rem)]">
            <Rich text={t.hero.title1} plate />
            <br />
            {t.hero.title2}
          </p>
          <div className="mt-8 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
            <Btn href="#booking" size="lg">
              {t.cta.bookOnline}
              <ArrowRight className="h-4 w-4" strokeWidth={3} />
            </Btn>
            <Btn href="#prices" variant="light" size="lg" accent="green">
              {t.cta.prices}
            </Btn>
          </div>
        </div>

        <div className="relative mx-auto h-[21rem] w-full max-w-[23rem] lg:mx-0 lg:h-[19rem] lg:w-[21rem] lg:max-w-none xl:h-[22.5rem] xl:w-[25rem]">
          <div className="photo pop absolute right-0 top-0 aspect-[3/4] w-[60%]" style={tilt(4, 500)}>
            <Image
              src={PHOTOS.portrait}
              alt={`${SITE.master[lang]} — ${t.hero.role}, DiLMadam Cosmetology`}
              fill
              priority
              placeholder="blur"
              sizes="(min-width: 1024px) 260px, 56vw"
              className="object-cover object-[50%_38%]"
            />
          </div>
          <div className="photo pop absolute bottom-0 left-0 z-10 aspect-[3/4] w-[44%]" style={tilt(-6, 650)}>
            <Image src={PHOTOS.facial} alt="" fill placeholder="blur" sizes="200px" className="object-cover object-[50%_60%]" />
          </div>
          <span
            className="pop absolute bottom-3 right-0 z-20 whitespace-nowrap rounded-full border-2 border-ink bg-white px-3.5 py-2 text-xs font-extrabold uppercase tracking-[0.04em]"
            style={tilt(-3, 800)}
          >
            {SITE.master[lang]} · {t.hero.role}
          </span>
          <Sticker kind="spark" className="absolute -top-5 left-[14%] w-16 max-sm:hidden lg:w-20" tilt={-10} />
          <Sticker kind="heart" className="absolute -right-4 top-[42%] z-20 w-14 max-sm:hidden" tilt={14} />
        </div>
      </div>

      <Stats />
    </section>
  );
}
