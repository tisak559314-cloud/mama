"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Car, Clock, MapPin, Navigation, Phone } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { MAP_LINKS, SITE } from "@/lib/site";
import { Logo } from "./Header";
import { Btn, card, chip, inner, InstagramIcon, label, Reveal, Sticker, TelegramIcon, Title } from "./ui";

export default function Contacts() {
  const { t, lang } = useLang();

  return (
    <section id="contacts" className={`${card} bg-glacier`}>
      <div className={inner}>
        <Title text={t.contacts.title} />
        <div className="mt-10 grid gap-3 sm:mt-14 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <div className="tile !rounded-card flex h-full flex-col bg-white p-5 sm:p-8">
              <div className="flex flex-col gap-4 min-[360px]:flex-row">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[0.875rem] border-2 border-ink bg-purple text-white">
                  <MapPin className="h-5 w-5" strokeWidth={2.25} />
                </span>
                <div className="min-w-0">
                  <p className={label}>{t.contacts.address}</p>
                  <p className="d d-s mt-2">{t.contacts.addressValue}</p>
                  <p className="mt-2 text-sm font-semibold text-muted">{t.contacts.floor}</p>
                </div>
              </div>

              <div className="tile mt-6 bg-violet-soft p-4">
                <p className={label}>{t.contacts.metro}</p>
                <ul className="mt-3 space-y-2">
                  {SITE.metro.map((m) => (
                    <li key={m.ru} className="flex items-center gap-3 text-sm font-bold">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 border-ink bg-orange text-[11px] font-extrabold" aria-hidden>
                        M
                      </span>
                      <span className="flex-1">{m[lang]}</span>
                      <span className="tabular-nums">
                        {m.km} {t.contacts.km}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 border-t-2 border-ink pt-3 text-xs font-semibold">{t.contacts.stop}</p>
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div className="flex gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={2.5} />
                  <div>
                    <p className={label}>{t.contacts.hours}</p>
                    <p className="mt-1 font-extrabold">{t.contacts.hoursValue}</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={2.5} />
                  <div>
                    <p className={label}>{t.contacts.phone}</p>
                    <a href={`tel:${SITE.phone}`} className="wipe mt-1 inline-block font-extrabold tabular-nums">
                      {SITE.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-7 grid gap-2 min-[380px]:grid-cols-2">
                <Btn href={SITE.telegram} external variant="light" accent="blue" className="w-full [&_.btn\_\_face]:px-3">
                  <TelegramIcon className="h-4 w-4" /> Telegram
                </Btn>
                <Btn href={SITE.instagram} external variant="light" accent="violet" className="w-full [&_.btn\_\_face]:px-3">
                  <InstagramIcon className="h-4 w-4" /> Instagram
                </Btn>
              </div>

              <div className="mt-auto pt-7">
                <p className={label}>{t.contacts.route}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {[
                    [lang === "ru" ? "Яндекс Карты" : "Yandex Xaritalar", MAP_LINKS.yandex],
                    ["2GIS", MAP_LINKS.twoGis],
                    ["Google Maps", MAP_LINKS.google],
                  ].map(([name, href]) => (
                    <a key={name} href={href} target="_blank" rel="noopener" className={chip(false)}>
                      <Navigation className="h-3.5 w-3.5" strokeWidth={2.5} /> {name}
                    </a>
                  ))}
                  <a href={MAP_LINKS.yandexGo} target="_blank" rel="noopener" className={`${chip(false)} !bg-yellow hover:!bg-white`}>
                    <Car className="h-4 w-4" strokeWidth={2.5} /> {t.contacts.taxi}
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="tile !rounded-card relative h-full min-h-[26rem] overflow-hidden bg-white lg:min-h-[38rem]">
              <iframe src={MAP_LINKS.yandexEmbed} title="Santa Lucia — Yandex Maps" loading="lazy" allowFullScreen className="absolute inset-0 h-full w-full" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const KINDS = ["spark", "flower", "heart", "smile"] as const;

export function Footer() {
  const { t } = useLang();
  const links = (["services", "prices", "about", "reviews", "training", "contacts"] as const).map((id) => [id, t.nav[id]] as const);
  const block = "rounded-card p-6 sm:p-8";
  const round = "grid h-12 w-12 place-items-center rounded-full border-2 border-ink bg-white transition-colors duration-200 hover:bg-yellow";

  return (
    <footer className="flex flex-col gap-[var(--gutter)] pb-24 sm:pb-2">
      <a href="#booking" className="block overflow-hidden py-2 sm:py-4" aria-label={t.cta.bookOnline}>
        <div className="marquee-track rev flex w-max items-center" aria-hidden>
          {Array.from({ length: 8 }, (_, i) => (
            <span key={i} className="flex items-center whitespace-nowrap">
              <span className="d px-[0.22em] pt-[0.08em] text-[clamp(4.5rem,15vw,15rem)] text-white">{t.cta.book}</span>
              <Sticker kind={KINDS[i % KINDS.length]} className="w-[clamp(2.5rem,7vw,7rem)] shrink-0" />
            </span>
          ))}
        </div>
      </a>

      <div className="grid gap-[var(--gutter)] lg:grid-cols-[1.3fr_1fr_1fr]">
        <div className={`${block} flex flex-col bg-green`}>
          <div>
            <Logo />
          </div>
          <p className="mt-6 max-w-sm font-semibold leading-snug">{t.footer.about}</p>
          <div className="mt-auto flex gap-2 pt-8">
            <a href={SITE.instagram} target="_blank" rel="noopener" aria-label="Instagram" className={round}>
              <InstagramIcon className="h-5 w-5" />
            </a>
            <a href={SITE.telegram} target="_blank" rel="noopener" aria-label="Telegram" className={round}>
              <TelegramIcon className="h-5 w-5" />
            </a>
            <a href={`tel:${SITE.phone}`} aria-label={t.cta.call} className={round}>
              <Phone className="h-5 w-5" strokeWidth={2.25} />
            </a>
          </div>
        </div>

        <nav className={`${block} bg-white`} aria-label={t.footer.nav}>
          <p className={label}>{t.footer.nav}</p>
          <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 lg:grid-cols-1">
            {links.map(([id, name]) => (
              <li key={id}>
                <a href={`#${id}`} className="d d-s wipe">
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={`${block} bg-blue`}>
          <p className={label}>{t.footer.contacts}</p>
          <a href={`tel:${SITE.phone}`} className="d mt-5 block whitespace-nowrap text-[clamp(2.25rem,3.3vw,3.25rem)] tabular-nums">
            {SITE.phoneDisplay}
          </a>
          <ul className="mt-5 space-y-2 font-bold leading-snug">
            <li>{t.contacts.addressValue}</li>
            <li>{t.contacts.hoursValue}</li>
            <li>
              <a href={SITE.telegram} target="_blank" rel="noopener" className="wipe">
                {SITE.telegramHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="flex flex-col gap-2 px-3 py-3 text-xs font-semibold text-white/70 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <p>
          © {new Date().getFullYear()} {SITE.name}. {t.footer.rights}
        </p>
        <Link href="/admin" className="transition-colors hover:text-white">
          {t.footer.admin}
        </Link>
      </div>
    </footer>
  );
}

export function MobileBar() {
  const { t } = useLang();
  const [hidden, setHidden] = useState(false);

  // Hide while the booking form or the footer is on screen
  useEffect(() => {
    const targets = [document.getElementById("booking"), document.querySelector("footer")].filter(Boolean) as Element[];
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      setHidden(visible.size > 0);
    });
    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] transition-transform duration-500 ease-[var(--ease)] sm:hidden ${
        hidden ? "translate-y-[120%]" : "translate-y-0"
      }`}
    >
      <div className="grid grid-cols-[auto_auto_1fr] gap-1.5 rounded-[1.375rem] border-2 border-ink bg-white p-1.5">
        <a href={`tel:${SITE.phone}`} aria-label={t.cta.call} className="grid h-12 w-12 place-items-center rounded-2xl border-2 border-ink bg-white">
          <Phone className="h-5 w-5" strokeWidth={2.25} />
        </a>
        <a href={SITE.telegram} target="_blank" rel="noopener" aria-label="Telegram" className="grid h-12 w-12 place-items-center rounded-2xl border-2 border-ink bg-blue">
          <TelegramIcon className="h-5 w-5" />
        </a>
        <a href="#booking" className="flex h-12 items-center justify-center rounded-2xl bg-ink text-sm font-extrabold uppercase tracking-wide text-white">
          {t.cta.bookOnline}
        </a>
      </div>
    </div>
  );
}
