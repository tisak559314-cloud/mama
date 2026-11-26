"use client";

import { useMemo, useState } from "react";
import { Clock, Search, X } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { CATEGORIES } from "@/lib/services";
import { useStore } from "@/lib/store";
import { formatPrice } from "@/lib/site";
import { CAT_TONE } from "./Services";
import { Btn, card, chip, inner, Reveal, Title, TONE } from "./ui";

export default function PriceList({ category, setCategory }: { category: string; setCategory: (c: string) => void }) {
  const { t, lang } = useLang();
  const { services, chooseService } = useStore();
  const [q, setQ] = useState("");

  const cats = useMemo(() => CATEGORIES.filter((c) => services.some((s) => s.category === c.key)), [services]);

  const groups = useMemo(() => {
    const query = q.trim().toLowerCase();
    return cats
      .filter((c) => query || category === "all" || c.key === category)
      .map((c) => ({
        cat: c,
        items: services.filter(
          (s) => s.category === c.key && (!query || s.name_ru.toLowerCase().includes(query) || s.name_uz.toLowerCase().includes(query)),
        ),
      }))
      .filter((g) => g.items.length);
  }, [services, category, q, cats]);

  const cur = lang === "ru" ? "сум" : "so'm";
  const tabs = [
    { key: "all", label: t.prices.all, count: services.length },
    ...cats.map((c) => ({ key: c.key, label: lang === "ru" ? c.ru : c.uz, count: services.filter((s) => s.category === c.key).length })),
  ];

  return (
    <section id="prices" className={`${card} bg-violet-soft`}>
      <div className={inner}>
        <Title text={t.prices.title} />

        <div className="mt-10 flex flex-col gap-3 lg:flex-row lg:items-start">
          <label className="relative block shrink-0 lg:w-80">
            <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2" strokeWidth={2.5} />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t.prices.search}
              className="h-14 w-full rounded-full border-2 border-ink bg-white pl-13 pr-12 font-bold outline-none transition-colors placeholder:font-semibold placeholder:text-muted focus:bg-yellow-soft"
            />
            {q && (
              <button onClick={() => setQ("")} className="absolute right-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full hover:bg-yellow" aria-label="Clear">
                <X className="h-4 w-4" strokeWidth={3} />
              </button>
            )}
          </label>

          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:flex-wrap lg:px-0 lg:pt-1.5" role="tablist">
            {tabs.map((c) => {
              const on = !q && category === c.key;
              return (
                <button
                  key={c.key}
                  role="tab"
                  aria-selected={on}
                  onClick={() => {
                    setQ("");
                    setCategory(c.key);
                  }}
                  className={chip(on)}
                >
                  {c.label}
                  <span className="text-xs tabular-nums opacity-60">{c.count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 gap-3 xl:columns-2 [&>*]:mb-3 [&>*]:break-inside-avoid">
          {groups.map(({ cat, items }) => (
            <Reveal key={cat.key}>
              <div className="tile overflow-hidden bg-white">
                <div className={`flex items-center gap-3 border-b-2 border-ink px-4 py-3.5 sm:px-5 ${TONE[CAT_TONE[cat.key]]}`}>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border-2 border-ink bg-white text-ink">
                    <cat.icon className="h-[18px] w-[18px]" strokeWidth={2.25} />
                  </span>
                  <h3 className="d d-s flex-1 pt-[0.08em]">{lang === "ru" ? cat.ru : cat.uz}</h3>
                </div>
                <ul className="divide-y-2 divide-ink">
                  {items.map((s) => {
                    const desc = lang === "ru" ? s.description_ru : s.description_uz;
                    const name = lang === "ru" ? s.name_ru : s.name_uz;
                    return (
                      <li key={s.id} className="flex flex-wrap items-center gap-x-3 gap-y-3 px-4 py-4 sm:flex-nowrap sm:px-5">
                        <div className="min-w-0 basis-full sm:flex-1 sm:basis-0">
                          <p className="font-bold leading-snug">
                            {name}
                            {s.popular && (
                              <span className="ml-2 inline-block rounded-full border-2 border-ink bg-yellow px-2 align-middle text-xs font-extrabold uppercase leading-5 tracking-wider">
                                {t.prices.hit}
                              </span>
                            )}
                          </p>
                          {(desc || s.duration_min) && (
                            <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[13px] font-semibold text-muted">
                              {s.duration_min && (
                                <span className="inline-flex items-center gap-1">
                                  <Clock className="h-3.5 w-3.5" /> {s.duration_min} {t.prices.min}
                                </span>
                              )}
                              {desc && <span>{desc}</span>}
                            </p>
                          )}
                        </div>
                        <p className="mr-auto shrink-0 whitespace-nowrap sm:mr-0 sm:text-right">
                          <span className="d text-[1.75rem] tabular-nums">
                            {formatPrice(s.price_from)}
                            {s.price_to ? `–${formatPrice(s.price_to)}` : ""}
                          </span>
                          <span className="ml-1 text-xs font-bold">{cur}</span>
                        </p>
                        <button
                          onClick={() => chooseService(s.id)}
                          className="grid h-11 shrink-0 place-items-center rounded-full border-2 border-ink bg-white px-4 text-xs font-extrabold uppercase tracking-wide transition-colors duration-200 hover:bg-yellow"
                          aria-label={`${t.prices.book}: ${name}`}
                        >
                          {t.prices.book}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
        {!groups.length && <p className="tile bg-white p-8 text-center font-bold">{t.prices.empty}</p>}

        <div className="tile mt-3 flex flex-col items-start gap-4 bg-yellow p-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <p className="font-bold leading-snug sm:text-lg">{t.prices.note}</p>
          <Btn onClick={() => chooseService("consult")} size="sm" accent="white" className="shrink-0">
            {t.prices.noteCta}
          </Btn>
        </div>
      </div>
    </section>
  );
}
