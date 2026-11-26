"use client";

import { useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarCheck, Check, ClipboardList, HeartHandshake, Plus, Sparkles } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { useStore } from "@/lib/store";
import { MAP_LINKS, SITE, minPriceLabel } from "@/lib/site";
import { MOCK_REVIEWS, PHOTOS } from "@/lib/content";
import avatar from "@/assets/ig/avatar.jpg";
import { Btn, card, inner, label, Reveal, Rich, Stars, Sticker, TelegramIcon, Title, TONE, type Tone } from "./ui";

const tilt = (deg: number) => ({ "--tilt": `${deg}deg` }) as CSSProperties;
const STEP_TONE: Tone[] = ["violet", "blue", "green", "yellow"];

export function Process() {
  const { t } = useLang();
  const steps = [
    { icon: CalendarCheck, title: t.process.s1t, desc: t.process.s1d },
    { icon: ClipboardList, title: t.process.s2t, desc: t.process.s2d },
    { icon: Sparkles, title: t.process.s3t, desc: t.process.s3d },
    { icon: HeartHandshake, title: t.process.s4t, desc: t.process.s4d },
  ];
  return (
    <section className={`${card} bg-white`}>
      <div className={inner}>
        <Title text={t.process.title} center />
        <ol className="mt-10 grid gap-3 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 80}>
              <li className={`tile tilt flex h-full min-h-[13rem] list-none flex-col p-5 sm:min-h-[17rem] sm:p-6 lg:min-h-[21rem] ${TONE[STEP_TONE[i]]}`} style={tilt(i % 2 ? 1.5 : -1.5)}>
                <div className="flex items-start justify-between">
                  <span className="d d-l">0{i + 1}</span>
                  <span className="grid h-12 w-12 place-items-center rounded-[0.875rem] border-2 border-ink bg-white">
                    <s.icon className="h-5 w-5" strokeWidth={2.25} />
                  </span>
                </div>
                <p className="d d-s mt-auto pt-8">{s.title}</p>
                <p className="mt-2 text-sm font-semibold leading-snug sm:text-[15px]">{s.desc}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

const AVATAR_BG = ["bg-violet", "bg-yellow", "bg-blue", "bg-green", "bg-orange", "bg-glacier"];

export function Reviews() {
  const { t, lang } = useLang();
  const track = useRef<HTMLDivElement>(null);

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const item = el.querySelector("article");
    el.scrollBy({ left: dir * ((item?.clientWidth ?? 320) + 12), behavior: "smooth" });
  };

  const arrow = "grid h-12 w-12 place-items-center rounded-full border-2 border-ink bg-white transition-colors duration-200 hover:bg-yellow";

  return (
    <section id="reviews" className={`${card} bg-green`}>
      <div className={inner}>
        <div className="flex items-end justify-between gap-6">
          <Title text={t.reviews.title} />
          <div className="hidden gap-2 pb-2 lg:flex">
            <button onClick={() => scroll(-1)} aria-label={t.reviews.prev} className={arrow}>
              <ArrowLeft className="h-5 w-5" strokeWidth={2.5} />
            </button>
            <button onClick={() => scroll(1)} aria-label={t.reviews.next} className={arrow}>
              <ArrowRight className="h-5 w-5" strokeWidth={2.5} />
            </button>
          </div>
        </div>

        <div className="mt-10 grid gap-3 lg:mt-14 lg:grid-cols-[21rem_minmax(0,1fr)]">
          <Reveal>
            <div className="tile !rounded-card flex h-full flex-col bg-yellow p-6 sm:p-7">
              <div className="flex items-end gap-3">
                <span className="d d-l">{SITE.salon.rating}</span>
                <div className="pb-2">
                  <Stars className="h-5 w-5" fill="fill-white" />
                </div>
              </div>
              <p className="mt-3 font-bold leading-snug">{t.reviews.rating}</p>
              <p className="text-sm font-semibold">
                {SITE.salon.ratingCount} {t.reviews.based}
              </p>
              <div className="mt-auto flex flex-col gap-3 border-t-2 border-ink pt-5 text-sm font-extrabold max-lg:mt-6">
                <a href={MAP_LINKS.yandexReviews} target="_blank" rel="noopener" className="flex items-center justify-between gap-3">
                  <span className="wipe">{t.reviews.yandex}</span> <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={3} />
                </a>
                <a href={SITE.instagram} target="_blank" rel="noopener" className="flex items-center justify-between gap-3">
                  <span className="wipe">{t.reviews.more}</span> <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={3} />
                </a>
              </div>
            </div>
          </Reveal>

          <div ref={track} className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:-mr-12 lg:px-0 lg:pr-12">
            {MOCK_REVIEWS.map((r, i) => (
              <article key={r.name} className="tile !rounded-card flex w-[86%] shrink-0 snap-start flex-col bg-white p-6 sm:w-[22.5rem] sm:p-7">
                <div className="flex items-center justify-between">
                  <Stars className="h-5 w-5" />
                  <span className="rounded-full border-2 border-ink px-2 text-xs font-extrabold uppercase leading-5 tracking-wider">{t.reviews.demo}</span>
                </div>
                <p className="mt-5 flex-1 text-lg font-semibold leading-snug">{lang === "ru" ? r.ru : r.uz}</p>
                <div className="mt-6 flex items-center gap-3 border-t-2 border-ink pt-5">
                  <span className={`d grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-ink pt-[0.1em] text-2xl ${AVATAR_BG[i % AVATAR_BG.length]}`}>{r.name[0]}</span>
                  <div className="min-w-0">
                    <p className="font-extrabold">{r.name}</p>
                    <p className="truncate text-xs font-semibold text-muted">
                      {r.service[lang]} · {r.date[lang]}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Training() {
  const { t, lang } = useLang();
  const { services } = useStore();
  const training = services.filter((s) => s.category === "training");
  const min = training.length ? Math.min(...training.map((s) => s.price_from)) : null;

  return (
    <section id="training" className={`${card} bg-purple text-white`}>
      <div className={`${inner} grid items-center gap-14 lg:grid-cols-[minmax(0,25rem)_1fr] lg:gap-20`}>
        <Reveal className="relative mx-auto w-full max-w-[22rem] lg:max-w-none">
          <div className="photo aspect-[4/5]" style={tilt(-4)}>
            <Image src={PHOTOS.consultation} alt="" fill placeholder="blur" sizes="(min-width: 1024px) 400px, 80vw" className="object-cover object-[50%_40%]" />
          </div>
          <div className="absolute -bottom-5 -right-2 rounded-[1.25rem] border-2 border-ink bg-white px-4 py-3 text-ink sm:-right-6" style={{ rotate: "3deg" }}>
            <p className={label}>{t.training.recent}</p>
            <p className="d d-s mt-1">«{t.training.recentName}»</p>
          </div>
          <Sticker kind="spark" className="absolute -left-6 -top-8 w-20" tilt={-12} />
        </Reveal>

        <div>
          <Title text={t.training.title} className="[&_em]:text-yellow" />
          <Reveal>
            <p className="mt-6 max-w-xl text-lg font-semibold leading-relaxed sm:text-xl">{t.training.lead}</p>
            <ul className="mt-7 flex flex-wrap gap-2">
              {[t.training.b1, t.training.b2, t.training.b3, t.training.b4].map((b) => (
                <li key={b} className="flex items-center gap-2 rounded-full border-2 border-ink bg-white py-1.5 pl-1.5 pr-4 text-sm font-bold text-ink">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-ink bg-green">
                    <Check className="h-3.5 w-3.5" strokeWidth={3.5} />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Btn href={SITE.telegram} external variant="accent" size="lg">
                <TelegramIcon className="h-4 w-4" /> {t.training.cta}
              </Btn>
              {min !== null && (
                <p className="font-bold">
                  {t.training.from} {minPriceLabel(min, lang)}
                </p>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  const { t } = useLang();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className={`${card} bg-white`}>
      <div className={`${inner} grid gap-12 lg:grid-cols-[24rem_1fr] lg:gap-20`}>
        <div>
          <Title text={t.faq.title} />
          <Reveal className="mt-10">
            <div className="tile bg-blue p-6">
              <div className="flex items-center gap-3">
                <Image src={avatar} alt="" placeholder="blur" className="h-12 w-12 rounded-full border-2 border-ink object-cover" />
                <p className="d d-s pt-[0.08em]">{t.faq.helpTitle}</p>
              </div>
              <p className="mt-4 font-semibold leading-snug">{t.faq.helpText}</p>
              <Btn href={SITE.telegram} external variant="light" className="mt-5 w-full">
                <TelegramIcon className="h-4 w-4" /> {t.cta.write}
              </Btn>
            </div>
          </Reveal>
        </div>

        <div className="divide-y-2 divide-ink self-start border-y-2 border-ink">
          {t.faq.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q}>
                <button onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen} className="group flex w-full items-center justify-between gap-5 py-5 text-left">
                  <span className="text-lg font-extrabold leading-snug sm:text-xl">{item.q}</span>
                  <span
                    className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-ink transition-[rotate,background-color] duration-500 ease-[var(--ease-bounce)] ${
                      isOpen ? "rotate-45 bg-yellow" : "bg-white group-hover:bg-yellow"
                    }`}
                  >
                    <Plus className="h-5 w-5" strokeWidth={2.5} />
                  </span>
                </button>
                <div className={`grid transition-[grid-template-rows,opacity,padding] duration-500 ease-[var(--ease)] ${isOpen ? "grid-rows-[1fr] pb-6 opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <p className="max-w-2xl overflow-hidden pr-12 font-medium leading-relaxed text-muted">{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  const { t } = useLang();
  return (
    <section className={`${card} bg-orange`}>
      <div className={`${inner} grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-12 xl:gap-20`}>
        <div>
          <Reveal>
            <h2 className="d d-l text-balance">
              <Rich text={t.finalCta.title} />
            </h2>
            <p className="mt-6 max-w-lg text-lg font-semibold leading-snug sm:text-xl">{t.finalCta.lead}</p>
            <div className="mt-9 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
              <Btn href="#booking" size="lg">
                {t.cta.bookOnline} <ArrowRight className="h-4 w-4" strokeWidth={3} />
              </Btn>
              <Btn href={SITE.telegram} external variant="light" size="lg" accent="blue">
                <TelegramIcon className="h-4 w-4" /> {t.cta.write}
              </Btn>
            </div>
          </Reveal>
        </div>
        <Reveal className="relative mx-auto w-[70%] max-w-[18rem] lg:w-[19rem] lg:max-w-none">
          <div className="photo aspect-[3/4]" style={tilt(5)}>
            <Image src={PHOTOS.remover} alt="" fill placeholder="blur" sizes="320px" className="object-cover object-[50%_28%]" />
          </div>
          <Sticker kind="smile" className="absolute -left-8 -top-8 w-20" tilt={-10} />
          <Sticker kind="flower" className="absolute -bottom-6 -right-6 w-20" tilt={8} />
        </Reveal>
      </div>
    </section>
  );
}
