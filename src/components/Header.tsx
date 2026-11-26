"use client";

import { useEffect, useRef, useState } from "react";
import { Clock, MapPin, Menu, Phone, X } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import { Btn, InstagramIcon, TelegramIcon } from "./ui";

export function Logo({ href = "#top" }: { href?: string }) {
  return (
    <a href={href} className="group inline-flex h-12 shrink-0 items-center gap-2 rounded-full border-2 border-ink bg-white py-1 pl-1 pr-3 text-ink min-[360px]:pr-4" aria-label={SITE.name}>
      <span className="grid h-9 w-9 place-items-center rounded-full bg-purple text-white transition-[rotate] duration-1000 ease-[var(--ease-bounce)] group-hover:rotate-[360deg]">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
          <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" />
        </svg>
      </span>
      <span className="d pt-[0.08em] text-[1.65rem] leading-none">DiLMadam</span>
    </a>
  );
}

export function LangSwitch() {
  const { lang, setLang } = useLang();
  return (
    <div className="flex h-12 shrink-0 items-center rounded-full border-2 border-ink bg-white p-1 text-xs font-extrabold" role="group" aria-label="Language">
      {(["ru", "uz"] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`grid h-full min-w-8 place-items-center rounded-full px-1.5 uppercase min-[360px]:min-w-10 min-[360px]:px-2.5 tracking-wider transition-colors duration-200 ${lang === l ? "bg-ink text-white" : "text-ink hover:bg-yellow"}`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

/** Hours, address and phone on the black page above the first card (desktop). */
export function InfoStrip() {
  const { t } = useLang();
  return (
    <div className="hidden h-8 items-center justify-between px-5 text-[13px] font-semibold text-white lg:flex">
      <div className="flex items-center gap-6">
        <span className="flex items-center gap-2">
          <Clock className="h-3.5 w-3.5 text-yellow" /> {t.top.hours}
        </span>
        <a href="#contacts" className="flex items-center gap-2">
          <MapPin className="h-3.5 w-3.5 text-yellow" /> <span className="wipe">{t.top.address}</span>
        </a>
      </div>
      <div className="flex items-center gap-5">
        <a href={`tel:${SITE.phone}`} className="flex items-center gap-2">
          <Phone className="h-3.5 w-3.5 text-yellow" /> <span className="wipe">{SITE.phoneDisplay}</span>
        </a>
        <a href={SITE.instagram} target="_blank" rel="noopener" aria-label="Instagram" className="transition-colors hover:text-yellow">
          <InstagramIcon className="h-4 w-4" />
        </a>
        <a href={SITE.telegram} target="_blank" rel="noopener" aria-label="Telegram" className="transition-colors hover:text-yellow">
          <TelegramIcon className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}

const SECTION_IDS = ["services", "prices", "about", "reviews", "contacts"] as const;
const ACTIVE_BG = ["bg-yellow", "bg-blue", "bg-green", "bg-violet", "bg-orange"];

export default function Header() {
  const { t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [tucked, setTucked] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const lastY = useRef(0);

  // Links fly away while scrolling down and come back on the way up
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (Math.abs(y - lastY.current) > 6) {
        setTucked(y > 480 && y > lastY.current);
        lastY.current = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the nav link of the section in view
  useEffect(() => {
    const els = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const links = SECTION_IDS.map((id) => [id, t.nav[id]] as const);

  return (
    <>
      <header
        className={`pointer-events-none fixed inset-x-0 z-50 transition-[top] duration-[600ms] ease-[var(--ease-bounce)] ${
          scrolled || open ? "top-3 sm:top-4" : "top-4 sm:top-6 lg:top-[4.25rem]"
        }`}
      >
        <div className="flex items-center justify-between gap-2 px-3 min-[360px]:px-4 sm:px-7 lg:px-9 [&>*]:pointer-events-auto">
          <Logo />
          <nav className="hidden items-center gap-1.5 lg:flex" aria-label="Main">
            {links.map(([id, label], i) => (
              <a
                key={id}
                href={`#${id}`}
                style={{ transitionDelay: `${i * 30}ms` }}
                className={`grid h-12 place-items-center rounded-full border-2 border-ink px-4 text-sm font-bold text-ink transition-[translate,opacity,background-color] duration-500 ease-[var(--ease)] ${
                  active === id ? ACTIVE_BG[i % ACTIVE_BG.length] : "bg-white hover:bg-yellow"
                } ${tucked ? "pointer-events-none -translate-y-[300%] opacity-0" : ""}`}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-1.5">
            <LangSwitch />
            <Btn href="#booking" size="sm" className="max-sm:hidden [&_.btn\_\_face]:min-h-12">
              {t.cta.book}
            </Btn>
            <button
              className="grid h-12 w-12 place-items-center rounded-full border-2 border-ink bg-white text-ink lg:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-label="Menu"
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" strokeWidth={2.5} /> : <Menu className="h-5 w-5" strokeWidth={2.5} />}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-[45] bg-ink p-[var(--gutter)] lg:hidden">
          <div className="rise flex h-full flex-col overflow-y-auto rounded-card bg-violet px-5 pb-6 pt-24">
            <nav className="flex flex-col border-t-2 border-ink">
              {links.map(([id, label], i) => (
                <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="flex items-baseline justify-between border-b-2 border-ink py-3.5">
                  <span className="d d-m">{label}</span>
                  <span className="text-xs font-extrabold tabular-nums">0{i + 1}</span>
                </a>
              ))}
            </nav>
            <div className="mt-auto grid gap-2 pt-8">
              <Btn href="#booking" onClick={() => setOpen(false)} className="w-full">
                {t.cta.bookOnline}
              </Btn>
              <div className="grid gap-2 min-[380px]:grid-cols-2">
                <Btn href={`tel:${SITE.phone}`} variant="light" className="w-full">
                  <Phone className="h-4 w-4" /> {t.cta.call}
                </Btn>
                <Btn href={SITE.telegram} external variant="light" accent="blue" className="w-full">
                  <TelegramIcon className="h-4 w-4" /> {t.cta.telegram}
                </Btn>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
