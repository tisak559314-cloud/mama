import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

type Payload = {
  name?: string;
  phone?: string;
  service_id?: string | null;
  service_name?: string | null;
  booking_date?: string;
  booking_time?: string;
  comment?: string | null;
  lang?: string;
};

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Payload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad_json" }, { status: 400 });
  }

  const row = {
    name: str(body.name, 80),
    phone: str(body.phone, 16),
    service_id: typeof body.service_id === "string" && /^[0-9a-f-]{36}$/i.test(body.service_id) ? body.service_id : null,
    service_name: str(body.service_name, 160) || null,
    booking_date: str(body.booking_date, 10),
    booking_time: str(body.booking_time, 5),
    comment: str(body.comment, 1000) || null,
    lang: body.lang === "uz" ? "uz" : "ru",
  };

  if (row.name.length < 2 || !/^\+998\d{9}$/.test(row.phone) || !/^\d{4}-\d{2}-\d{2}$/.test(row.booking_date) || !/^\d{2}:\d{2}$/.test(row.booking_time)) {
    return NextResponse.json({ error: "invalid" }, { status: 422 });
  }

  // Insert without returning the row: visitors are not allowed to read bookings (RLS).
  const { error } = await supabase.from("bookings").insert(row);
  if (error) {
    if (error.code === "23505") return NextResponse.json({ code: "slot_taken" }, { status: 409 });
    console.error("booking insert failed", error);
    return NextResponse.json({ error: "db" }, { status: 500 });
  }

  await notifyTelegram(row).catch((e) => console.error("telegram notify failed", e));
  return NextResponse.json({ ok: true });
}

async function notifyTelegram(row: { name: string; phone: string; service_name: string | null; booking_date: string; booking_time: string; comment: string | null }) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return;
  const [y, m, d] = row.booking_date.split("-");
  const esc = (s: string) => s.replace(/[<>&]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" })[c]!);
  const text = [
    "🌸 <b>Новая запись с сайта</b>",
    `👤 ${esc(row.name)}`,
    `📞 ${row.phone}`,
    `💆 ${esc(row.service_name || "—")}`,
    `🗓 ${d}.${m}.${y} в ${row.booking_time}`,
    row.comment ? `💬 ${esc(row.comment)}` : "",
  ]
    .filter(Boolean)
    .join("\n");
  await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text, parse_mode: "HTML" }),
  });
}
