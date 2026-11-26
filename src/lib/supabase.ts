import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// Browser + server client with the publishable key. Access is governed by RLS (supabase/schema.sql).
export const supabase = createClient(url, key);

export type Service = {
  id: string;
  category: string;
  name_ru: string;
  name_uz: string;
  description_ru: string | null;
  description_uz: string | null;
  price_from: number;
  price_to: number | null;
  duration_min: number | null;
  popular: boolean;
  active: boolean;
  sort: number;
};

export type BookingStatus = "new" | "confirmed" | "done" | "cancelled" | "no_show";

export type Booking = {
  id: string;
  created_at: string;
  name: string;
  phone: string;
  service_id: string | null;
  service_name: string | null;
  booking_date: string;
  booking_time: string;
  comment: string | null;
  lang: "ru" | "uz";
  status: BookingStatus;
  admin_note: string | null;
  source: string;
};
