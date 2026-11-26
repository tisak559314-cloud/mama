"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import Image from "next/image";
import { CalendarCheck, CalendarPlus, Check, ChevronLeft, ChevronRight, Clock, Loader2, MapPin, Moon, Phone, Sun, Sunrise } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { CATEGORIES } from "@/lib/services";
import { useStore } from "@/lib/store";
import { supabase } from "@/lib/supabase";
import { SITE, SLOT_GROUPS, formatPrice, priceLabel } from "@/lib/site";
import { addDays, dayParts, formatPhone, googleCalendarUrl, isSlotOpen, tashkentNow } from "@/lib/date";
import avatar from "@/assets/ig/avatar.jpg";
import { Btn, card, chip, inner, label, Reveal, Sticker, TelegramIcon, Title } from "./ui";

const DAYS_AHEAD = 28;
const CONSULT = "consult";
const GROUP_ICONS = { morning: Sunrise, day: Sun, evening: Moon } as const;

const field =
  "w-full min-h-14 rounded-2xl border-2 border-ink bg-white px-4 py-3 text-[15px] font-bold text-ink outline-none transition-colors placeholder:font-semibold placeholder:text-muted focus:bg-yellow-soft aria-[invalid=true]:border-danger aria-[invalid=true]:bg-[#fff1ec]";
const errText = "mt-2 text-sm font-bold text-danger";

function Step({ n, title, done, children }: { n: number; title: string; done: boolean; children: ReactNode }) {
  const id = `booking-step-${n}`;
  return (
    <div role="group" aria-labelledby={id} className="relative min-w-0 sm:pl-16">
      <div className="mb-5 flex items-center gap-3 sm:block">
        <span
          className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-ink text-sm font-extrabold transition-colors duration-300 sm:absolute sm:left-0 sm:top-0 ${
            done ? "bg-green" : "bg-white"
          }`}
        >
          {done ? <Check className="h-5 w-5" strokeWidth={3.5} /> : n}
        </span>
        <h3 id={id} className="d d-s sm:pt-2">
          {title}
        </h3>
      </div>
      {children}
    </div>
  );
}

export default function Booking() {
  const { t, lang } = useLang();
  const { services, selection, prefill } = useStore();
  const now = useMemo(() => tashkentNow(), []);
  const dates = useMemo(() => Array.from({ length: DAYS_AHEAD }, (_, i) => addDays(now.date, i)), [now.date]);
  const strip = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  const [serviceId, setServiceId] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("+998 ");
  const [comment, setComment] = useState("");
  const [showComment, setShowComment] = useState(false);
  const [busy, setBusy] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  useEffect(() => {
    if (selection) {
      setServiceId(selection.id);
      setErrors((e) => ({ ...e, service: "" }));
    }
  }, [selection]);

  useEffect(() => {
    if (!prefill) return;
    setDate(prefill.date);
    setTime(prefill.time);
    setErrors((e) => ({ ...e, date: "", time: "" }));
    const el = strip.current?.querySelector<HTMLElement>(`[data-date="${prefill.date}"]`);
    el?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [prefill]);

  useEffect(() => {
    if (!date) return;
    let cancelled = false;
    supabase.rpc("busy_slots", { d: date }).then(({ data }) => {
      if (!cancelled) setBusy(Array.isArray(data) ? (data as string[]) : []);
    });
    return () => {
      cancelled = true;
    };
  }, [date]);

  const selected = services.find((s) => s.id === serviceId);
  const popular = services.filter((s) => s.popular).slice(0, 4);
  const digits = phone.replace(/\D/g, "");
  const dayLabel = (d: string) => {
    const p = dayParts(d);
    return `${p.day} ${t.months[p.month]}`;
  };
  const visibleMonth = date ? dayParts(date).month : dayParts(now.date).month;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!serviceId) errs.service = t.booking.errService;
    if (!date) errs.date = t.booking.errDate;
    if (!time) errs.time = t.booking.errTime;
    if (name.trim().length < 2) errs.name = t.booking.errName;
    if (!/^998\d{9}$/.test(digits)) errs.phone = t.booking.errPhone;
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setState("sending");
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: `+${digits}`,
          service_id: selected && !selected.id.startsWith("local-") ? selected.id : null,
          service_name: serviceId === CONSULT || !selected ? "Консультация" : selected.name_ru,
          booking_date: date,
          booking_time: time,
          comment: comment.trim() || null,
          lang,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (json.code === "slot_taken") {
          setBusy((b) => [...b, time]);
          setTime("");
          setErrors({ time: t.booking.errTaken });
          setState("idle");
          return;
        }
        throw new Error(json.error || "failed");
      }
      setState("done");
      requestAnimationFrame(() => panel.current?.scrollIntoView({ behavior: "smooth", block: "center" }));
    } catch {
      setState("error");
    }
  };

  const reset = () => {
    setState("idle");
    setTime("");
    setComment("");
    setShowComment(false);
  };

  const serviceTitle = serviceId === CONSULT ? t.booking.consult : selected ? (lang === "ru" ? selected.name_ru : selected.name_uz) : "";
  const calendarUrl =
    state === "done" && date && time
      ? googleCalendarUrl({
          title: `DiLMadam Cosmetology — ${serviceTitle || "консультация"}`,
          date,
          time,
          minutes: selected?.duration_min ?? 60,
          location: `${t.contacts.addressValue} (Santa Lucia)`,
          details: `${SITE.phoneDisplay} · ${SITE.telegram}`,
        })
      : "";

  const summaryRows = [
    { k: t.booking.sService, v: serviceTitle },
    { k: t.booking.sDate, v: date ? `${dayLabel(date)}, ${t.days[dayParts(date).weekday].toLowerCase()}` : "" },
    { k: t.booking.sTime, v: time },
    { k: t.booking.sPrice, v: selected ? priceLabel(selected.price_from, selected.price_to, lang) : "" },
    { k: t.booking.sDuration, v: selected?.duration_min ? `${selected.duration_min} ${t.prices.min}` : "" },
  ];

  return (
    <section id="booking" className={`${card} bg-violet`}>
      <div className={inner}>
        <Title text={t.booking.title} center />

        <Reveal className="mt-10 sm:mt-14">
          <div ref={panel} className="tile !rounded-card scroll-mt-24 overflow-hidden bg-white lg:grid lg:grid-cols-[22rem_1fr]">
            {/* Summary */}
            <aside className="hidden bg-ink p-8 text-white lg:flex lg:flex-col">
              <div className="flex items-center gap-3">
                <Image src={avatar} alt="" placeholder="blur" className="h-14 w-14 rounded-full border-2 border-white object-cover" />
                <div>
                  <p className="d d-s">{SITE.master[lang]}</p>
                  <p className="mt-1 text-xs font-semibold text-white/70">{t.hero.role} · DiLMadam</p>
                </div>
              </div>
              <p className={`${label} mt-10 text-yellow`}>{t.booking.summary}</p>
              <dl className="mt-3 divide-y-2 divide-white/20">
                {summaryRows.map((r) => (
                  <div key={r.k} className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="text-sm font-semibold text-white/70">{r.k}</dt>
                    <dd className={`text-right text-sm font-extrabold ${r.v ? "text-white" : "text-white/40"}`}>{r.v || t.booking.notChosen}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-auto space-y-3 pt-10 text-sm font-semibold text-white/80">
                <p className="flex gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-yellow" /> {t.top.address}
                </p>
                <a href={`tel:${SITE.phone}`} className="flex gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-yellow" /> <span className="wipe">{SITE.phoneDisplay}</span>
                </a>
                <p className="flex gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-yellow" /> {t.booking.payNote}
                </p>
              </div>
            </aside>

            <div className="min-w-0 p-5 sm:p-8 lg:p-12">
              {state === "done" ? (
                <div className="flex flex-col items-center py-8 text-center sm:py-12" role="status">
                  <Sticker kind="smile" className="pop w-24" />
                  <h3 className="d d-ml mt-6">{t.booking.okTitle}</h3>
                  <p className="mt-4 max-w-md font-semibold text-muted">{t.booking.okText}</p>
                  <div className="tile mt-8 w-full max-w-sm divide-y-2 divide-ink bg-violet-soft px-5 text-left">
                    {summaryRows
                      .filter((r) => r.v)
                      .map((r) => (
                        <div key={r.k} className="flex justify-between gap-4 py-3 text-sm">
                          <span className="font-semibold text-muted">{r.k}</span>
                          <span className="text-right font-extrabold">{r.v}</span>
                        </div>
                      ))}
                  </div>
                  <div className="mt-8 flex w-full max-w-sm flex-col gap-2">
                    <Btn href={calendarUrl} external className="w-full">
                      <CalendarPlus className="h-4 w-4" /> {t.booking.okCalendar}
                    </Btn>
                    <div className="grid gap-2 min-[380px]:grid-cols-2">
                      <Btn href={SITE.telegram} external variant="light" accent="blue" className="w-full [&_.btn\_\_face]:px-3">
                        <TelegramIcon className="h-4 w-4" /> Telegram
                      </Btn>
                      <Btn onClick={reset} variant="light" className="w-full [&_.btn\_\_face]:px-3">
                        {t.booking.okAgain}
                      </Btn>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={submit} noValidate className="space-y-10">
                  <Step n={1} title={t.booking.step1} done={!!serviceId}>
                    <select
                      value={serviceId}
                      onChange={(e) => {
                        setServiceId(e.target.value);
                        setErrors((er) => ({ ...er, service: "" }));
                      }}
                      aria-label={t.booking.step1}
                      aria-invalid={!!errors.service}
                      className={`${field} select-chevron`}
                    >
                      <option value="">{t.booking.servicePh}</option>
                      <option value={CONSULT}>{t.booking.consult}</option>
                      {CATEGORIES.map((c) => {
                        const items = services.filter((s) => s.category === c.key);
                        if (!items.length) return null;
                        return (
                          <optgroup key={c.key} label={lang === "ru" ? c.ru : c.uz}>
                            {items.map((s) => (
                              <option key={s.id} value={s.id}>
                                {lang === "ru" ? s.name_ru : s.name_uz} — {priceLabel(s.price_from, s.price_to, lang)}
                              </option>
                            ))}
                          </optgroup>
                        );
                      })}
                    </select>
                    {errors.service && <p className={errText}>{errors.service}</p>}
                    {popular.length > 0 && (
                      <div className="mt-4">
                        <p className={`${label} mb-2`}>{t.booking.popular}</p>
                        <div className="flex flex-wrap gap-2">
                          {popular.map((s) => (
                            <button
                              type="button"
                              key={s.id}
                              onClick={() => {
                                setServiceId(s.id);
                                setErrors((er) => ({ ...er, service: "" }));
                              }}
                              aria-pressed={serviceId === s.id}
                              className={`${chip(serviceId === s.id)} !h-auto min-h-11 max-w-full !shrink py-1.5 text-left`}
                            >
                              {lang === "ru" ? s.name_ru.split(" (")[0] : s.name_uz.split(" (")[0]}
                              <span className="whitespace-nowrap text-xs tabular-nums opacity-60">{formatPrice(s.price_from)}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </Step>

                  <Step n={2} title={t.booking.step2} done={!!date && !!time}>
                    <div className="mb-3 flex items-center justify-between">
                      <p className="font-extrabold capitalize">{t.monthsFull[visibleMonth]}</p>
                      <div className="hidden gap-1.5 sm:flex">
                        {[-1, 1].map((d) => (
                          <button
                            type="button"
                            key={d}
                            onClick={() => strip.current?.scrollBy({ left: d * 320, behavior: "smooth" })}
                            className="grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-white transition-colors duration-200 hover:bg-yellow"
                            aria-label={d < 0 ? "←" : "→"}
                          >
                            {d < 0 ? <ChevronLeft className="h-4 w-4" strokeWidth={3} /> : <ChevronRight className="h-4 w-4" strokeWidth={3} />}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div ref={strip} className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:-mx-0 sm:px-0">
                      {dates.map((d, i) => {
                        const p = dayParts(d);
                        const active = d === date;
                        const dayName = i === 0 ? t.booking.today : i === 1 ? t.booking.tomorrow : t.days[p.weekday];
                        return (
                          <button
                            type="button"
                            key={d}
                            data-date={d}
                            onClick={() => {
                              setDate(d);
                              setTime("");
                              setErrors((er) => ({ ...er, date: "", time: "" }));
                            }}
                            aria-pressed={active}
                            className={`flex w-[4.5rem] shrink-0 flex-col items-center rounded-2xl border-2 border-ink px-1 py-3 transition-colors duration-200 ${
                              active ? "bg-ink text-white" : p.weekday === 0 || p.weekday === 6 ? "bg-violet-soft hover:bg-yellow" : "bg-white hover:bg-yellow"
                            }`}
                          >
                            <span className="text-xs font-bold">{dayName}</span>
                            <span className="d mt-1 text-[2rem] leading-[0.9]">{p.day}</span>
                            <span className="text-xs font-bold">{t.months[p.month]}</span>
                          </button>
                        );
                      })}
                    </div>
                    {errors.date && <p className={errText}>{errors.date}</p>}

                    <div className={`mt-6 grid gap-4 transition-opacity sm:grid-cols-3 ${date ? "" : "pointer-events-none opacity-40"}`} aria-disabled={!date}>
                      {SLOT_GROUPS.map((g) => {
                        const Icon = GROUP_ICONS[g.key];
                        return (
                          <div key={g.key}>
                            <p className={`${label} mb-2 flex items-center gap-1.5`}>
                              <Icon className="h-3.5 w-3.5" strokeWidth={2.5} /> {t.booking[g.key]}
                            </p>
                            <div className="grid grid-cols-3 gap-2 sm:grid-cols-2">
                              {g.slots.map((slot) => {
                                const off = !date || !isSlotOpen(date, slot, now) || busy.includes(slot);
                                const active = slot === time;
                                return (
                                  <button
                                    type="button"
                                    key={slot}
                                    disabled={off}
                                    onClick={() => {
                                      setTime(slot);
                                      setErrors((er) => ({ ...er, time: "" }));
                                    }}
                                    aria-pressed={active}
                                    className={`h-11 rounded-full border-2 text-sm font-extrabold tabular-nums transition-colors duration-200 ${
                                      active
                                        ? "border-ink bg-ink text-white"
                                        : off
                                          ? "cursor-not-allowed border-ink/15 text-ink/40 line-through"
                                          : "border-ink bg-white hover:bg-yellow"
                                    }`}
                                  >
                                    {slot}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    {!date && <p className="mt-3 text-sm font-semibold text-muted">{t.booking.pickDate}</p>}
                    {errors.time && <p className={errText}>{errors.time}</p>}
                  </Step>

                  <Step n={3} title={t.booking.step3} done={name.trim().length > 1 && /^998\d{9}$/.test(digits)}>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="b-name" className={`${label} mb-2 block`}>
                          {t.booking.name}
                        </label>
                        <input id="b-name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder={t.booking.namePh} className={field} aria-invalid={!!errors.name} maxLength={80} />
                        {errors.name && <p className={errText}>{errors.name}</p>}
                      </div>
                      <div>
                        <label htmlFor="b-phone" className={`${label} mb-2 block`}>
                          {t.booking.phone}
                        </label>
                        <input
                          id="b-phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          value={phone}
                          onChange={(e) => setPhone(formatPhone(e.target.value))}
                          placeholder="+998 90 123-45-67"
                          className={`${field} tabular-nums`}
                          aria-invalid={!!errors.phone}
                        />
                        {errors.phone && <p className={errText}>{errors.phone}</p>}
                      </div>
                    </div>
                    {showComment ? (
                      <div className="mt-4">
                        <label htmlFor="b-comment" className={`${label} mb-2 block`}>
                          {t.booking.comment}
                        </label>
                        <textarea id="b-comment" rows={3} value={comment} onChange={(e) => setComment(e.target.value)} placeholder={t.booking.commentPh} className={`${field} resize-none`} maxLength={1000} autoFocus />
                      </div>
                    ) : (
                      <button type="button" onClick={() => setShowComment(true)} className="wipe mt-4 text-sm font-extrabold">
                        + {t.booking.addComment}
                      </button>
                    )}
                  </Step>

                  {state === "error" && (
                    <p className="tile bg-[#fff1ec] px-4 py-3 text-sm font-bold text-danger" role="alert">
                      {t.booking.errSend}
                    </p>
                  )}

                  <div className="border-t-2 border-ink pt-8">
                    {/* Compact summary on small screens */}
                    {(serviceTitle || time) && (
                      <p className="tile mb-4 bg-violet-soft px-4 py-3 text-sm font-bold lg:hidden">{[serviceTitle, date && dayLabel(date), time].filter(Boolean).join(" · ")}</p>
                    )}
                    <Btn type="submit" disabled={state === "sending"} size="lg" accent="green" className="w-full">
                      {state === "sending" ? (
                        <>
                          <Loader2 className="h-5 w-5 animate-spin" /> {t.booking.sending}
                        </>
                      ) : (
                        <>
                          <CalendarCheck className="h-5 w-5" />
                          {t.booking.submit}
                          {date && time ? ` · ${dayLabel(date)}, ${time}` : ""}
                        </>
                      )}
                    </Btn>
                    <p className="mt-4 text-center text-xs font-medium leading-relaxed text-muted">{t.booking.consent}</p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
