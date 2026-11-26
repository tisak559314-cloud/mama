"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { supabase, type Service } from "./supabase";
import { FALLBACK_SERVICES } from "./services";
import { TIME_SLOTS } from "./site";
import { addDays, isSlotOpen, tashkentNow } from "./date";

export type Slot = { date: string; time: string };

type Store = {
  services: Service[];
  /** New object on every pick, so picking the same service again still re-applies it. */
  selection: { id: string } | null;
  chooseService: (id: string) => void;
  /** First free slot within a week: undefined while loading, null when nothing is free. */
  nextSlot: Slot | null | undefined;
  prefill: Slot | null;
  applySlot: (slot: Slot) => void;
};

const StoreContext = createContext<Store>({
  services: FALLBACK_SERVICES,
  selection: null,
  chooseService: () => {},
  nextSlot: undefined,
  prefill: null,
  applySlot: () => {},
});

const scrollToBooking = () => document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });

export function StoreProvider({ children }: { children: ReactNode }) {
  const [services, setServices] = useState<Service[]>(FALLBACK_SERVICES);
  const [selection, setSelection] = useState<{ id: string } | null>(null);
  const [nextSlot, setNextSlot] = useState<Slot | null | undefined>(undefined);
  const [prefill, setPrefill] = useState<Slot | null>(null);

  useEffect(() => {
    supabase
      .from("services")
      .select("*")
      .eq("active", true)
      .order("sort")
      .then(({ data, error }) => {
        if (!error && data && data.length) setServices(data as Service[]);
      });
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const now = tashkentNow();
      for (let i = 0; i < 7; i++) {
        const date = addDays(now.date, i);
        const { data } = await supabase.rpc("busy_slots", { d: date });
        const busy = Array.isArray(data) ? (data as string[]) : [];
        const time = TIME_SLOTS.find((s) => !busy.includes(s) && isSlotOpen(date, s, now));
        if (time) {
          if (!cancelled) setNextSlot({ date, time });
          return;
        }
      }
      if (!cancelled) setNextSlot(null);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const chooseService = (id: string) => {
    setSelection({ id });
    scrollToBooking();
  };

  const applySlot = (slot: Slot) => {
    setPrefill({ ...slot });
    scrollToBooking();
  };

  return (
    <StoreContext.Provider value={{ services, selection, chooseService, nextSlot, prefill, applySlot }}>
      {children}
    </StoreContext.Provider>
  );
}

export const useStore = () => useContext(StoreContext);
