"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import type { Session } from "@supabase/supabase-js";
import {
  Bell,
  CalendarDays,
  Check,
  Clock,
  ExternalLink,
  Inbox,
  ListChecks,
  Loader2,
  LogOut,
  Phone,
  Plus,
  RefreshCw,
  Search,
  Tag,
  Trash2,
  X,
} from "lucide-react";
import { supabase, type Booking, type BookingStatus, type Service } from "@/lib/supabase";
import { CATEGORIES, SEED_SERVICES } from "@/lib/services";
import { addDays, dayParts, tashkentNow } from "@/lib/date";
import { formatPrice } from "@/lib/site";
import { Logo } from "@/components/Header";
import { TelegramIcon } from "@/components/ui";

const STATUS: Record<BookingStatus, { label: string; cls: string; dot: string }> = {
  new: { label: "Новая", cls: "bg-accent-soft text-accent", dot: "bg-accent" },
  confirmed: { label: "Подтверждена", cls: "bg-[#e6f1ea] text-success", dot: "bg-success" },
  done: { label: "Выполнена", cls: "bg-surface-2 text-ink", dot: "bg-ink" },
  cancelled: { label: "Отменена", cls: "bg-[#f7e3e1] text-danger", dot: "bg-danger" },
  no_show: { label: "Не пришла", cls: "bg-[#f8eedb] text-warning", dot: "bg-warning" },
};
const MONTHS = ["янв", "фев", "мар", "апр", "мая", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"];
const WEEKDAYS = ["воскресенье", "понедельник", "вторник", "среда", "четверг", "пятница", "суббота"];

const input = "w-full rounded-xl border border-line bg-surface px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-accent";

function prettyPhone(p: string) {
  const d = p.replace(/\D/g, "");
  return d.length === 12 ? `+${d.slice(0, 3)} ${d.slice(3, 5)} ${d.slice(5, 8)}-${d.slice(8, 10)}-${d.slice(10)}` : p;
}

function dateTitle(iso: string, today: string) {
  const p = dayParts(iso);
  const rel = iso === today ? "Сегодня · " : iso === addDays(today, 1) ? "Завтра · " : iso === addDays(today, -1) ? "Вчера · " : "";
  return `${rel}${p.day} ${MONTHS[p.month]}, ${WEEKDAYS[p.weekday]}`;
}

function beep() {
  try {
    const ctx = new AudioContext();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.connect(g);
    g.connect(ctx.destination);
    o.frequency.value = 880;
    g.gain.setValueAtTime(0.15, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
    o.start();
    o.stop(ctx.currentTime + 0.4);
  } catch {}
}

export default function AdminPage() {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setReady(true);
    });
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!session) {
      setIsAdmin(null);
      return;
    }
    supabase.rpc("is_admin").then(({ data, error }) => setIsAdmin(!error && data === true));
  }, [session]);

  if (!ready) return <FullScreen><Loader2 className="h-6 w-6 animate-spin text-accent" /></FullScreen>;
  if (!session) return <Login />;
  if (isAdmin === null) return <FullScreen><Loader2 className="h-6 w-6 animate-spin text-accent" /></FullScreen>;
  if (!isAdmin)
    return (
      <FullScreen>
        <div className="max-w-sm rounded-3xl border border-line bg-surface p-8 text-center">
          <p className="font-display text-2xl text-ink">Нет доступа</p>
          <p className="mt-2 text-sm text-muted">
            Аккаунт <b>{session.user.email}</b> не добавлен в таблицу <code>admins</code>. Добавьте email в Supabase и обновите страницу.
          </p>
          <button onClick={() => supabase.auth.signOut()} className="mt-6 text-sm font-semibold text-accent">Выйти</button>
        </div>
      </FullScreen>
    );
  return <Dashboard email={session.user.email ?? ""} />;
}

function FullScreen({ children }: { children: React.ReactNode }) {
  return <div className="grid min-h-dvh place-items-center bg-bg px-4">{children}</div>;
}

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErr("");
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (error) setErr("Неверный email или пароль");
    setLoading(false);
  };

  return (
    <FullScreen>
      <form onSubmit={submit} className="w-full max-w-sm rounded-[2rem] border border-line bg-surface p-8 shadow-[var(--shadow-lift)]">
        <Logo href="/" />
        <h1 className="mt-6 font-display text-3xl font-medium text-ink">Вход в админ-панель</h1>
        <p className="mt-1 text-sm text-muted">Онлайн-записи и прайс-лист</p>
        <div className="mt-6 space-y-3">
          <input type="email" autoComplete="email" required placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className={input} />
          <input type="password" autoComplete="current-password" required placeholder="Пароль" value={password} onChange={(e) => setPassword(e.target.value)} className={input} />
        </div>
        {err && <p className="mt-3 text-sm text-danger">{err}</p>}
        <button disabled={loading} className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-accent py-3 text-sm font-semibold text-white transition hover:bg-accent-hover disabled:opacity-60">
          {loading && <Loader2 className="h-4 w-4 animate-spin" />} Войти
        </button>
        <Link href="/" className="mt-4 block text-center text-xs text-muted hover:text-ink">← На сайт</Link>
      </form>
    </FullScreen>
  );
}

function Dashboard({ email }: { email: string }) {
  const [tab, setTab] = useState<"bookings" | "services">("bookings");
  const [newCount, setNewCount] = useState(0);

  return (
    <div className="min-h-dvh bg-bg">
      <header className="sticky top-0 z-30 border-b border-line bg-surface/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Logo href="/admin" />
            <span className="hidden rounded-full bg-surface-2 px-2.5 py-1 text-[11px] font-semibold text-muted sm:inline">admin</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden text-sm text-muted md:inline">{email}</span>
            <a href="/" target="_blank" className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted hover:text-ink" title="Открыть сайт">
              <ExternalLink className="h-4 w-4" />
            </a>
            <button onClick={() => supabase.auth.signOut()} className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted hover:text-ink" title="Выйти">
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
        <nav className="mx-auto flex max-w-6xl gap-1 px-4 sm:px-6">
          {[
            { key: "bookings", label: "Записи", icon: CalendarDays, badge: newCount },
            { key: "services", label: "Прайс-лист", icon: Tag, badge: 0 },
          ].map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key as typeof tab)}
              className={`relative flex items-center gap-2 px-3 pb-3 pt-1 text-sm font-semibold transition ${tab === t.key ? "text-ink" : "text-muted hover:text-ink"}`}
            >
              <t.icon className="h-4 w-4" /> {t.label}
              {t.badge > 0 && <span className="rounded-full bg-accent px-1.5 py-0.5 text-[10px] leading-none text-white">{t.badge}</span>}
              {tab === t.key && <span className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-accent" />}
            </button>
          ))}
        </nav>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        <div className={tab === "bookings" ? "" : "hidden"}>
          <Bookings onNewCount={setNewCount} />
        </div>
        {tab === "services" && <Services />}
      </main>
    </div>
  );
}

/* ───────────────────────── Bookings ───────────────────────── */

type Range = "today" | "upcoming" | "week" | "past" | "all" | "day";

function Bookings({ onNewCount }: { onNewCount: (n: number) => void }) {
  const today = useMemo(() => tashkentNow().date, []);
  const [rows, setRows] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [status, setStatus] = useState<BookingStatus | "all">("all");
  const [range, setRange] = useState<Range>("upcoming");
  const [day, setDay] = useState(today);
  const [q, setQ] = useState("");
  const [toast, setToast] = useState<string>("");
  const [openId, setOpenId] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("bookings")
      .select("*")
      .order("booking_date", { ascending: true })
      .order("booking_time", { ascending: true })
      .limit(2000);
    if (error) setError(error.message);
    else {
      setError("");
      setRows(data as Booking[]);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
    const ch = supabase
      .channel("bookings-live")
      .on("postgres_changes", { event: "*", schema: "public", table: "bookings" }, (payload) => {
        if (payload.eventType === "INSERT") {
          const b = payload.new as Booking;
          setRows((r) => (r.some((x) => x.id === b.id) ? r : [...r, b]));
          setToast(`Новая запись: ${b.name}, ${b.booking_time}`);
          clearTimeout(toastTimer.current);
          toastTimer.current = setTimeout(() => setToast(""), 6000);
          beep();
        } else if (payload.eventType === "UPDATE") {
          const b = payload.new as Booking;
          setRows((r) => r.map((x) => (x.id === b.id ? b : x)));
        } else if (payload.eventType === "DELETE") {
          const id = (payload.old as { id: string }).id;
          setRows((r) => r.filter((x) => x.id !== id));
        }
      })
      .subscribe();
    return () => {
      supabase.removeChannel(ch);
    };
  }, [load]);

  const newCount = rows.filter((r) => r.status === "new").length;
  useEffect(() => onNewCount(newCount), [newCount, onNewCount]);

  const stats = useMemo(() => {
    const weekEnd = addDays(today, 7);
    return {
      new: newCount,
      today: rows.filter((r) => r.booking_date === today && ["new", "confirmed"].includes(r.status)).length,
      week: rows.filter((r) => r.booking_date >= today && r.booking_date < weekEnd && ["new", "confirmed"].includes(r.status)).length,
      done: rows.filter((r) => r.status === "done" && r.booking_date.slice(0, 7) === today.slice(0, 7)).length,
    };
  }, [rows, today, newCount]);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    const qDigits = query.replace(/\D/g, "");
    return rows
      .filter((r) => status === "all" || r.status === status)
      .filter((r) => {
        if (range === "today") return r.booking_date === today;
        if (range === "upcoming") return r.booking_date >= today;
        if (range === "week") return r.booking_date >= today && r.booking_date < addDays(today, 7);
        if (range === "past") return r.booking_date < today;
        if (range === "day") return r.booking_date === day;
        return true;
      })
      .filter(
        (r) =>
          !query ||
          r.name.toLowerCase().includes(query) ||
          (qDigits.length >= 3 && r.phone.includes(qDigits)) ||
          (r.service_name ?? "").toLowerCase().includes(query),
      )
      .sort((a, b) => {
        const k = `${a.booking_date} ${a.booking_time}`.localeCompare(`${b.booking_date} ${b.booking_time}`);
        return range === "past" ? -k : k;
      });
  }, [rows, status, range, q, today, day]);

  const grouped = useMemo(() => {
    const m = new Map<string, Booking[]>();
    for (const r of filtered) m.set(r.booking_date, [...(m.get(r.booking_date) ?? []), r]);
    return [...m.entries()];
  }, [filtered]);

  const update = async (id: string, patch: Partial<Booking>) => {
    const prev = rows;
    setRows((r) => r.map((x) => (x.id === id ? { ...x, ...patch } : x)));
    const { error } = await supabase.from("bookings").update(patch).eq("id", id);
    if (error) {
      setRows(prev);
      setToast(error.code === "23505" ? "Это время уже занято другой активной записью" : `Ошибка: ${error.message}`);
    }
  };

  const remove = async (id: string) => {
    if (!window.confirm("Удалить запись навсегда?")) return;
    const { error } = await supabase.from("bookings").delete().eq("id", id);
    if (!error) setRows((r) => r.filter((x) => x.id !== id));
  };

  const demoCount = rows.filter((r) => r.source === "demo").length;
  const removeDemo = async () => {
    if (!window.confirm(`Удалить ${demoCount} демо-записей?`)) return;
    const { error } = await supabase.from("bookings").delete().eq("source", "demo");
    if (error) setToast(`Ошибка: ${error.message}`);
    else setRows((r) => r.filter((x) => x.source !== "demo"));
  };

  const week = Array.from({ length: 7 }, (_, i) => {
    const d = addDays(today, i);
    return { d, count: rows.filter((r) => r.booking_date === d && ["new", "confirmed"].includes(r.status)).length };
  });

  return (
    <div>
      {demoCount > 0 && (
        <div className="mb-5 flex flex-col gap-3 rounded-2xl border border-gold/40 bg-[#fbf5ea] p-4 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-ink">
            <b>Демо-режим.</b> Показаны {demoCount} примерных записей, чтобы было видно, как работает панель. Новые заявки с сайта появятся рядом.
          </p>
          <button onClick={removeDemo} className="shrink-0 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white transition hover:bg-danger">
            Удалить демо-записи
          </button>
        </div>
      )}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { label: "Новые заявки", value: stats.new, icon: Bell, accent: true, onClick: () => { setStatus("new"); setRange("all"); } },
          { label: "Сегодня", value: stats.today, icon: Clock, onClick: () => { setStatus("all"); setRange("today"); } },
          { label: "Ближайшие 7 дней", value: stats.week, icon: CalendarDays, onClick: () => { setStatus("all"); setRange("week"); } },
          { label: "Выполнено за месяц", value: stats.done, icon: ListChecks, onClick: () => { setStatus("done"); setRange("all"); } },
        ].map((s) => (
          <button
            key={s.label}
            onClick={s.onClick}
            className={`rounded-2xl border p-4 text-left transition hover:-translate-y-0.5 sm:p-5 ${s.accent && s.value ? "border-accent/30 bg-accent text-white" : "border-line bg-surface"}`}
          >
            <s.icon className={`h-4 w-4 ${s.accent && s.value ? "text-white/80" : "text-muted"}`} />
            <p className="mt-3 font-display text-4xl font-medium leading-none">{s.value}</p>
            <p className={`mt-1.5 text-xs ${s.accent && s.value ? "text-white/80" : "text-muted"}`}>{s.label}</p>
          </button>
        ))}
      </div>

      <div className="no-scrollbar -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:grid lg:grid-cols-7 lg:px-0">
        {week.map(({ d, count }, i) => {
          const p = dayParts(d);
          const on = range === "day" && day === d;
          return (
            <button
              key={d}
              onClick={() => {
                setDay(d);
                setRange("day");
                setStatus("all");
              }}
              className={`flex w-[84px] shrink-0 flex-col items-start rounded-2xl border p-3 text-left transition lg:w-auto ${
                on ? "border-accent bg-accent text-white" : "border-line bg-surface hover:border-accent/40"
              }`}
            >
              <span className={`text-[11px] font-semibold uppercase ${on ? "text-white/75" : "text-muted"}`}>
                {i === 0 ? "Сегодня" : i === 1 ? "Завтра" : WEEKDAYS[p.weekday].slice(0, 2)}
              </span>
              <span className="mt-1 font-display text-2xl font-semibold leading-none">
                {p.day} <span className={`text-sm font-normal ${on ? "text-white/75" : "text-muted"}`}>{MONTHS[p.month]}</span>
              </span>
              <span className={`mt-2 text-xs ${on ? "text-white/85" : count ? "font-semibold text-accent" : "text-muted"}`}>
                {count ? `${count} ${count === 1 ? "запись" : count < 5 ? "записи" : "записей"}` : "свободно"}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:px-0">
          {([
            ["upcoming", "Предстоящие"],
            ["today", "Сегодня"],
            ["week", "Неделя"],
            ["past", "Прошедшие"],
            ["all", "Все даты"],
          ] as [Range, string][]).map(([k, l]) => (
            <button key={k} onClick={() => setRange(k)} className={`shrink-0 rounded-full px-3.5 py-2 text-sm font-medium transition ${range === k ? "bg-ink text-white" : "bg-surface text-muted hover:text-ink"}`}>
              {l}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <select value={status} onChange={(e) => setStatus(e.target.value as BookingStatus | "all")} className={`${input} w-auto`}>
            <option value="all">Все статусы</option>
            {Object.entries(STATUS).map(([k, v]) => (
              <option key={k} value={k}>{v.label}</option>
            ))}
          </select>
          <label className="relative flex-1 lg:w-64 lg:flex-none">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Имя, телефон, услуга" className={`${input} pl-9`} />
          </label>
          <button onClick={load} className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-xl border border-line bg-surface text-muted hover:text-ink" title="Обновить">
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>

      {error && (
        <div className="mt-6 rounded-2xl border border-danger/30 bg-[#f7e3e1] p-4 text-sm text-danger">
          Не удалось загрузить записи: {error}. Проверьте, что SQL из <code>supabase/schema.sql</code> выполнен.
        </div>
      )}

      <div className="mt-6 space-y-8">
        {!loading && !grouped.length && !error && (
          <div className="flex flex-col items-center rounded-3xl border border-dashed border-line py-16 text-center">
            <Inbox className="h-8 w-8 text-muted" />
            <p className="mt-3 font-semibold text-ink">Записей нет</p>
            <p className="mt-1 text-sm text-muted">Попробуйте другой период или статус</p>
          </div>
        )}
        {grouped.map(([date, items]) => (
          <section key={date}>
            <h2 className="mb-3 flex items-baseline gap-2 text-sm font-semibold text-ink first-letter:uppercase">
              {dateTitle(date, today)}
              <span className="font-normal text-muted">· {items.length}</span>
            </h2>
            <div className="overflow-hidden rounded-2xl border border-line bg-surface">
              {items.map((b) => (
                <BookingRow key={b.id} b={b} open={openId === b.id} onToggle={() => setOpenId(openId === b.id ? null : b.id)} onUpdate={update} onDelete={remove} />
              ))}
            </div>
          </section>
        ))}
      </div>

      {toast && (
        <div className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-full bg-ink px-5 py-3 text-sm text-white shadow-[var(--shadow-lift)]" role="status">
          <Bell className="h-4 w-4 text-[#e2b7c8]" /> {toast}
          <button onClick={() => setToast("")} aria-label="Закрыть"><X className="h-4 w-4 text-white/60" /></button>
        </div>
      )}
    </div>
  );
}

function BookingRow({
  b,
  open,
  onToggle,
  onUpdate,
  onDelete,
}: {
  b: Booking;
  open: boolean;
  onToggle: () => void;
  onUpdate: (id: string, patch: Partial<Booking>) => void;
  onDelete: (id: string) => void;
}) {
  const [note, setNote] = useState(b.admin_note ?? "");
  useEffect(() => setNote(b.admin_note ?? ""), [b.admin_note]);
  const s = STATUS[b.status];
  const created = new Date(b.created_at).toLocaleString("ru-RU", { timeZone: "Asia/Tashkent", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

  return (
    <div className={`border-b border-line last:border-b-0 ${b.status === "new" ? "bg-accent-soft/40" : ""}`}>
      <button onClick={onToggle} className="flex w-full items-center gap-4 px-4 py-4 text-left sm:px-5" aria-expanded={open}>
        <span className="w-14 shrink-0 font-display text-2xl font-semibold tabular-nums text-ink">{b.booking_time}</span>
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-2 truncate font-semibold text-ink">
            {b.name}
            {b.source === "demo" && <span className="rounded-full bg-[#fbf5ea] px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold">демо</span>}
          </span>
          <span className="block truncate text-sm text-muted">{b.service_name || "—"}</span>
        </span>
        <span className="hidden text-sm tabular-nums text-muted md:block">{prettyPhone(b.phone)}</span>
        <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${s.cls}`}>
          <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
          <span className="hidden sm:inline">{s.label}</span>
        </span>
      </button>

      {open && (
        <div className="grid gap-5 border-t border-line bg-bg/60 px-4 py-5 sm:px-5 lg:grid-cols-[1fr_1fr]">
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <a href={`tel:${b.phone}`} className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white">
                <Phone className="h-4 w-4" /> {prettyPhone(b.phone)}
              </a>
              <a href={`https://t.me/${b.phone}`} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full bg-[#229ED9] px-4 py-2 text-sm font-semibold text-white">
                <TelegramIcon className="h-4 w-4" /> Telegram
              </a>
            </div>
            {b.comment && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">Комментарий клиента</p>
                <p className="mt-1 whitespace-pre-wrap text-sm text-ink">{b.comment}</p>
              </div>
            )}
            <p className="text-xs text-muted">
              Заявка создана {created} · язык {b.lang.toUpperCase()}
            </p>
          </div>
          <div className="space-y-4">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">Статус</p>
              <div className="flex flex-wrap gap-2">
                {(Object.keys(STATUS) as BookingStatus[]).map((k) => (
                  <button
                    key={k}
                    onClick={() => onUpdate(b.id, { status: k })}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${b.status === k ? `${STATUS[k].cls} border-transparent` : "border-line bg-surface text-muted hover:text-ink"}`}
                  >
                    {b.status === k && <Check className="h-3.5 w-3.5" />} {STATUS[k].label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">Заметка (видна только вам)</p>
              <textarea
                rows={2}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                onBlur={() => note !== (b.admin_note ?? "") && onUpdate(b.id, { admin_note: note || null })}
                placeholder="Например: аллергия на…, предоплата…"
                className={`${input} resize-none`}
              />
            </div>
            <button onClick={() => onDelete(b.id)} className="inline-flex items-center gap-1.5 text-xs font-semibold text-danger hover:underline">
              <Trash2 className="h-3.5 w-3.5" /> Удалить запись
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ───────────────────────── Services ───────────────────────── */

type Draft = Omit<Service, "id"> & { id?: string };

const emptyDraft = (): Draft => ({
  category: "cleansing",
  name_ru: "",
  name_uz: "",
  description_ru: null,
  description_uz: null,
  price_from: 0,
  price_to: null,
  duration_min: 60,
  popular: false,
  active: true,
  sort: 1000,
});

function Services() {
  const [rows, setRows] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [edit, setEdit] = useState<Draft | null>(null);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase.from("services").select("*").order("sort");
    if (error) setErr(error.message);
    else setRows(data as Service[]);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const seed = async () => {
    setSaving(true);
    const { error } = await supabase.from("services").insert(
      SEED_SERVICES.map((s, i) => ({ description_ru: null, description_uz: null, ...s, active: true, sort: (i + 1) * 10 })),
    );
    if (error) setErr(error.message);
    await load();
    setSaving(false);
  };

  const save = async (e: FormEvent) => {
    e.preventDefault();
    if (!edit) return;
    setSaving(true);
    setErr("");
    const { id, ...data } = edit;
    const payload = { ...data, price_to: data.price_to || null, duration_min: data.duration_min || null };
    const { error } = id ? await supabase.from("services").update(payload).eq("id", id) : await supabase.from("services").insert(payload);
    if (error) setErr(error.message);
    else {
      setEdit(null);
      await load();
    }
    setSaving(false);
  };

  const remove = async (id: string) => {
    if (!window.confirm("Удалить услугу? Существующие записи сохранятся.")) return;
    await supabase.from("services").delete().eq("id", id);
    setEdit(null);
    load();
  };

  const toggle = async (s: Service, patch: Partial<Service>) => {
    setRows((r) => r.map((x) => (x.id === s.id ? { ...x, ...patch } : x)));
    await supabase.from("services").update(patch).eq("id", s.id);
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-medium text-ink">Прайс-лист</h1>
          <p className="text-sm text-muted">Изменения сразу появляются на сайте</p>
        </div>
        <button onClick={() => setEdit(emptyDraft())} className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover">
          <Plus className="h-4 w-4" /> Добавить услугу
        </button>
      </div>

      {err && <p className="mt-4 rounded-xl bg-[#f7e3e1] px-4 py-3 text-sm text-danger">{err}</p>}

      {!loading && !rows.length && (
        <div className="mt-6 rounded-3xl border border-dashed border-line p-8 text-center">
          <p className="font-semibold text-ink">В базе пока нет услуг</p>
          <p className="mt-1 text-sm text-muted">Сайт показывает стартовый прайс. Загрузите его в базу, чтобы редактировать цены.</p>
          <button onClick={seed} disabled={saving} className="mt-5 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-60">
            {saving && <Loader2 className="h-4 w-4 animate-spin" />} Загрузить стартовый прайс ({SEED_SERVICES.length})
          </button>
        </div>
      )}

      <div className="mt-6 space-y-8">
        {CATEGORIES.map((c) => {
          const items = rows.filter((s) => s.category === c.key);
          if (!items.length) return null;
          return (
            <section key={c.key}>
              <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-ink">
                <c.icon className="h-4 w-4 text-accent" /> {c.ru}
              </h2>
              <div className="overflow-hidden rounded-2xl border border-line bg-surface">
                {items.map((s) => (
                  <div key={s.id} className={`flex items-center gap-3 border-b border-line px-4 py-3 last:border-b-0 sm:px-5 ${s.active ? "" : "opacity-50"}`}>
                    <button onClick={() => setEdit(s)} className="min-w-0 flex-1 text-left">
                      <p className="truncate font-medium text-ink">
                        {s.name_ru}
                        {s.popular && <span className="ml-2 rounded-full bg-accent-soft px-1.5 py-0.5 text-[10px] font-semibold text-accent">HIT</span>}
                      </p>
                      <p className="truncate text-xs text-muted">{s.name_uz}{s.duration_min ? ` · ${s.duration_min} мин` : ""}</p>
                    </button>
                    <span className="shrink-0 text-sm font-semibold tabular-nums text-ink">
                      {formatPrice(s.price_from)}
                      {s.price_to ? `–${formatPrice(s.price_to)}` : ""}
                    </span>
                    <label className="flex shrink-0 cursor-pointer items-center" title={s.active ? "Показывается на сайте" : "Скрыта"}>
                      <input type="checkbox" className="peer sr-only" checked={s.active} onChange={(e) => toggle(s, { active: e.target.checked })} />
                      <span className="relative h-6 w-10 rounded-full bg-line transition after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition peer-checked:bg-success peer-checked:after:translate-x-4" />
                    </label>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {edit && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 p-0 backdrop-blur-sm sm:items-center sm:p-4" onClick={() => setEdit(null)}>
          <form
            onSubmit={save}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-surface p-6 shadow-[var(--shadow-lift)] sm:rounded-3xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl font-medium text-ink">{edit.id ? "Редактировать услугу" : "Новая услуга"}</h3>
              <button type="button" onClick={() => setEdit(null)} aria-label="Закрыть"><X className="h-5 w-5 text-muted" /></button>
            </div>
            <div className="mt-5 grid gap-4">
              <Field label="Категория">
                <select value={edit.category} onChange={(e) => setEdit({ ...edit, category: e.target.value })} className={input}>
                  {CATEGORIES.map((c) => <option key={c.key} value={c.key}>{c.ru}</option>)}
                </select>
              </Field>
              <Field label="Название (RU)">
                <input required value={edit.name_ru} onChange={(e) => setEdit({ ...edit, name_ru: e.target.value })} className={input} />
              </Field>
              <Field label="Название (UZ)">
                <input required value={edit.name_uz} onChange={(e) => setEdit({ ...edit, name_uz: e.target.value })} className={input} />
              </Field>
              <Field label="Описание (RU)">
                <input value={edit.description_ru ?? ""} onChange={(e) => setEdit({ ...edit, description_ru: e.target.value || null })} className={input} />
              </Field>
              <Field label="Описание (UZ)">
                <input value={edit.description_uz ?? ""} onChange={(e) => setEdit({ ...edit, description_uz: e.target.value || null })} className={input} />
              </Field>
              <div className="grid grid-cols-3 gap-3">
                <Field label="Цена, сум">
                  <input required type="number" min={0} step={1000} value={edit.price_from} onChange={(e) => setEdit({ ...edit, price_from: Number(e.target.value) })} className={input} />
                </Field>
                <Field label="До (необяз.)">
                  <input type="number" min={0} step={1000} value={edit.price_to ?? ""} onChange={(e) => setEdit({ ...edit, price_to: e.target.value ? Number(e.target.value) : null })} className={input} />
                </Field>
                <Field label="Минут">
                  <input type="number" min={0} value={edit.duration_min ?? ""} onChange={(e) => setEdit({ ...edit, duration_min: e.target.value ? Number(e.target.value) : null })} className={input} />
                </Field>
              </div>
              <div className="flex flex-wrap gap-5">
                <label className="flex items-center gap-2 text-sm text-ink">
                  <input type="checkbox" checked={edit.popular} onChange={(e) => setEdit({ ...edit, popular: e.target.checked })} className="h-4 w-4 accent-[var(--accent)]" /> Хит
                </label>
                <label className="flex items-center gap-2 text-sm text-ink">
                  <input type="checkbox" checked={edit.active} onChange={(e) => setEdit({ ...edit, active: e.target.checked })} className="h-4 w-4 accent-[var(--accent)]" /> Показывать на сайте
                </label>
                <label className="flex items-center gap-2 text-sm text-ink">
                  Порядок
                  <input type="number" value={edit.sort} onChange={(e) => setEdit({ ...edit, sort: Number(e.target.value) })} className={`${input} w-20 py-1.5`} />
                </label>
              </div>
            </div>
            <div className="mt-6 flex items-center justify-between gap-3">
              {edit.id ? (
                <button type="button" onClick={() => remove(edit.id!)} className="inline-flex items-center gap-1.5 text-sm font-semibold text-danger">
                  <Trash2 className="h-4 w-4" /> Удалить
                </button>
              ) : <span />}
              <button disabled={saving} className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover disabled:opacity-60">
                {saving && <Loader2 className="h-4 w-4 animate-spin" />} Сохранить
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted">{label}</span>
      {children}
    </label>
  );
}
