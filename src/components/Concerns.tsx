"use client";

import { useMemo, useState, type CSSProperties } from "react";
import Image from "next/image";
import { Clock } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { useStore } from "@/lib/store";
import { CONCERNS } from "@/lib/content";
import { priceLabel } from "@/lib/site";
import { ArrowDot, card, chip, inner, label, Reveal, Sticker, Title, TONE, type Tone } from "./ui";

const KINDS = ["spark", "heart", "flower", "drop", "smile"] as const;

/** Giant running line on the black page between cards. */
export function Marquee() {
  const { t } = useLang();
  const n = t.marquee.length;
  const items = [...t.marquee, ...t.marquee];
  return (
    <div className="overflow-hidden py-2 sm:py-4" aria-hidden>
      <div className="marquee-track flex w-max items-center">
        {items.map((s, i) => (
          <span key={i} className="flex items-center whitespace-nowrap">
            <span className="d px-[0.22em] pt-[0.08em] text-[clamp(4.5rem,15vw,15rem)] text-white">{s}</span>
            <Sticker kind={KINDS[(i % n) % KINDS.length]} className="w-[clamp(2.5rem,7vw,7rem)] shrink-0" />
          </span>
        ))}
      </div>
    </div>
  );
}

const PANEL: Tone[] = ["violet", "blue", "green", "yellow", "orange", "white", "green-soft"];

export default function Concerns() {
  const { t, lang } = useLang();
  const { services, chooseService } = useStore();
  const [active, setActive] = useState(CONCERNS[0].key);
  const index = CONCERNS.findIndex((c) => c.key === active);
  const concern = CONCERNS[index];

  const matches = useMemo(
    () => services.filter((s) => concern.match.some((m) => s.name_ru.toLowerCase().includes(m))).slice(0, 4),
    [services, concern],
  );

  return (
    <section className={`${card} bg-glacier`}>
      <div className={inner}>
        <Title text={t.concerns.title} center />

        <div className="no-scrollbar -mx-5 mt-10 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0" role="tablist">
          {CONCERNS.map((c) => {
            const on = c.key === active;
            return (
              <button key={c.key} role="tab" aria-selected={on} onClick={() => setActive(c.key)} className={chip(on)}>
                <c.icon className="h-4 w-4" strokeWidth={2.5} />
                {c[lang].t}
              </button>
            );
          })}
        </div>

        <Reveal className="mt-6 sm:mt-8">
          <div className={`tile !rounded-card overflow-hidden transition-colors duration-500 ${TONE[PANEL[index % PANEL.length]]}`}>
            <div key={concern.key} className="rise grid gap-8 p-5 sm:p-8 lg:grid-cols-[20rem_1fr] lg:items-center lg:gap-14 lg:p-12">
              <div className="relative mx-auto w-[62%] min-w-0 max-w-[16rem] lg:w-full lg:max-w-none">
                <div className="photo aspect-[3/4]" style={{ "--tilt": "-4deg" } as CSSProperties}>
                  <Image src={concern.image} alt="" fill placeholder="blur" sizes="(min-width: 1024px) 320px, 60vw" className="object-cover object-[50%_35%]" />
                </div>
                <Sticker kind={KINDS[index % KINDS.length]} className="absolute -bottom-5 -right-6 w-20" tilt={10} />
              </div>

              <div className="min-w-0">
                <h3 className="d d-m text-balance">{concern[lang].t}</h3>
                <p className="mt-4 max-w-xl font-semibold leading-relaxed sm:text-lg">{concern[lang].d}</p>

                <p className={`${label} mt-8`}>{t.concerns.recommended}</p>
                <ul className="mt-3 grid gap-2">
                  {matches.map((s) => (
                    <li key={s.id}>
                      <button
                        onClick={() => chooseService(s.id)}
                        className="group flex w-full items-center gap-3 rounded-[1.25rem] border-2 border-ink bg-white px-4 py-3 text-left text-ink transition-[translate] duration-500 ease-[var(--ease-bounce)] hover:-translate-y-0.5"
                      >
                        <span className="min-w-0 flex-1">
                          <span className="block font-bold leading-snug">{lang === "ru" ? s.name_ru : s.name_uz}</span>
                          <span className="mt-0.5 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs font-semibold text-muted">
                            {s.duration_min && (
                              <span className="flex items-center gap-1">
                                <Clock className="h-3 w-3" /> {s.duration_min} {t.prices.min}
                              </span>
                            )}
                            <span className="font-extrabold tabular-nums text-ink sm:hidden">{priceLabel(s.price_from, s.price_to, lang)}</span>
                          </span>
                        </span>
                        <span className="whitespace-nowrap text-sm font-extrabold tabular-nums max-sm:hidden">{priceLabel(s.price_from, s.price_to, lang)}</span>
                        <ArrowDot className="!h-9 !w-9 max-sm:hidden" />
                      </button>
                    </li>
                  ))}
                </ul>

                <button onClick={() => chooseService("consult")} className="mt-6 text-left text-sm font-bold">
                  {t.concerns.unsure} <span className="wipe font-extrabold">{t.concerns.unsureCta} →</span>
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
