// All booking dates are in Tashkent time (UTC+5, no DST).
const TZ = "Asia/Tashkent";

export function tashkentNow() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)!.value;
  return { date: `${get("year")}-${get("month")}-${get("day")}`, time: `${get("hour").replace("24", "00")}:${get("minute")}` };
}

export function addDays(iso: string, n: number) {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

export function dayParts(iso: string) {
  const d = new Date(`${iso}T00:00:00Z`);
  return { weekday: d.getUTCDay(), day: d.getUTCDate(), month: d.getUTCMonth() };
}

/** "+998901234567" → "+998 90 123-45-67" */
export function formatPhone(p: string) {
  const d = p.replace(/\D/g, "").replace(/^998/, "");
  const m = d.match(/^(\d{0,2})(\d{0,3})(\d{0,2})(\d{0,2})/)!;
  return ["+998", m[1], m[2] && m[2], m[3] && `-${m[3]}`, m[4] && `-${m[4]}`]
    .filter(Boolean)
    .join(" ")
    .replace(/ -/g, "-");
}

const toMin = (hhmm: string) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3, 5));

/** Slots today need at least an hour's notice. */
export function isSlotOpen(date: string, slot: string, now: { date: string; time: string }) {
  if (date > now.date) return true;
  if (date < now.date) return false;
  return toMin(slot) >= toMin(now.time) + 60;
}

/** Google Calendar "add event" link — contains only the procedure and address, no client data. */
export function googleCalendarUrl(opts: { title: string; date: string; time: string; minutes: number; location: string; details: string }) {
  const start = new Date(`${opts.date}T${opts.time}:00Z`);
  const end = new Date(start.getTime() + opts.minutes * 60000);
  const fmt = (d: Date) => d.toISOString().slice(0, 19).replace(/[-:]/g, "");
  const p = new URLSearchParams({
    action: "TEMPLATE",
    text: opts.title,
    dates: `${fmt(start)}/${fmt(end)}`,
    ctz: "Asia/Tashkent",
    location: opts.location,
    details: opts.details,
  });
  return `https://calendar.google.com/calendar/render?${p.toString()}`;
}
