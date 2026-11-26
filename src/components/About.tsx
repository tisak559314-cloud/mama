"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import { FlaskConical, GraduationCap, Play, ShieldCheck, Stethoscope } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import { IG_POSTS, PHOTOS } from "@/lib/content";
import avatar from "@/assets/ig/avatar.jpg";
import { ArrowDot, card, inner, InstagramIcon, Reveal, Sticker, Title } from "./ui";

const tilt = (deg: number) => ({ "--tilt": `${deg}deg` }) as CSSProperties;

function YearsBadge() {
  const { t } = useLang();
  const text = "DiLMadam · cosmetology · Tashkent · ";
  return (
    <div className="relative grid h-28 w-28 place-items-center rounded-full border-2 border-ink bg-purple text-white sm:h-32 sm:w-32">
      <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <path id="badge-circle" d="M50,50 m-39,0 a39,39 0 1,1 78,0 a39,39 0 1,1 -78,0" />
        </defs>
        <text fill="currentColor" className="text-[8px] font-extrabold uppercase tracking-[0.3em]">
          <textPath href="#badge-circle">{text}</textPath>
        </text>
      </svg>
      <div className="text-center">
        <span className="d block text-[2.75rem] leading-[0.8]">{SITE.experienceYears}</span>
        <span className="mt-0.5 block text-[9px] font-extrabold uppercase tracking-[0.1em]" aria-hidden>
          {t.about.years.split(" ")[0]}
        </span>
        <span className="sr-only">{t.about.years}</span>
      </div>
    </div>
  );
}

const ICON_BG = ["bg-violet", "bg-green", "bg-blue", "bg-orange"];

export default function About() {
  const { t } = useLang();
  const features = [
    { icon: Stethoscope, title: t.about.f1t, desc: t.about.f1d },
    { icon: FlaskConical, title: t.about.f2t, desc: t.about.f2d },
    { icon: ShieldCheck, title: t.about.f3t, desc: t.about.f3d },
    { icon: GraduationCap, title: t.about.f4t, desc: t.about.f4d },
  ];

  return (
    <section id="about" className={`${card} bg-yellow`}>
      <div className={inner}>
        <Title text={t.about.title} />

        <div className="mt-12 grid items-center gap-14 lg:mt-16 lg:grid-cols-[minmax(0,27rem)_1fr] lg:gap-20">
          {/* Collage */}
          <Reveal className="relative mx-auto w-full max-w-[25rem] pb-10 pr-8 lg:max-w-none">
            <div className="photo aspect-[4/5]" style={tilt(-3)}>
              <Image src={PHOTOS.cabinet} alt="DiLMadam cosmetology" fill placeholder="blur" sizes="(min-width: 1024px) 400px, 80vw" className="object-cover object-[50%_45%]" />
            </div>
            <div className="photo !absolute bottom-0 right-0 aspect-[3/4] w-[42%]" style={tilt(6)}>
              <Image src={PHOTOS.laser} alt="" fill placeholder="blur" sizes="200px" className="object-cover object-[50%_8%]" />
            </div>
            <div className="absolute -left-3 -top-8 sm:-left-8">
              <YearsBadge />
            </div>
            <Sticker kind="flower" className="absolute -bottom-2 left-[14%] w-16" tilt={-8} />
          </Reveal>

          <div>
            <Reveal>
              <p className="max-w-2xl text-lg font-semibold leading-relaxed sm:text-xl">{t.about.p1}</p>
            </Reveal>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {features.map((f, i) => (
                <Reveal key={f.title} delay={i * 60}>
                  <div className="tile flex h-full gap-3.5 bg-white p-4">
                    <span className={`grid h-[46px] w-[46px] shrink-0 place-items-center rounded-[14px] border-2 border-ink ${ICON_BG[i]}`}>
                      <f.icon className="h-5 w-5" strokeWidth={2.25} />
                    </span>
                    <div>
                      <p className="font-extrabold leading-snug">{f.title}</p>
                      <p className="mt-1 text-sm font-semibold leading-snug text-muted">{f.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-3">
              <a href={IG_POSTS[2].href} target="_blank" rel="noopener" className="group tile lift flex items-center gap-4 bg-white p-3 pr-4">
                <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-[14px] border-2 border-ink">
                  <Image src={PHOTOS.laser} alt="" fill placeholder="blur" sizes="64px" className="scale-150 object-cover object-[30%_5%]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-extrabold">{t.about.certs}</span>
                  <span className="mt-0.5 block text-sm font-semibold leading-snug text-muted">{t.about.certsSub}</span>
                </span>
                <ArrowDot />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Instagram reels on the bare black page. */
export function Gallery() {
  const { t, lang } = useLang();
  return (
    <section className="px-3 py-14 text-white sm:px-8 sm:py-20 lg:px-12">
      <div className={inner}>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Title text={t.gallery.title} />
          <Reveal>
            <a href={SITE.instagram} target="_blank" rel="noopener" className="group flex w-full items-center gap-3 rounded-full bg-white p-1.5 text-ink sm:w-auto">
              <Image src={avatar} alt="" placeholder="blur" className="h-12 w-12 rounded-full border-2 border-ink object-cover" />
              <span className="min-w-0 flex-1 pr-2 leading-tight">
                <span className="block truncate font-extrabold">{SITE.instagramHandle}</span>
                <span className="block text-sm font-semibold text-muted">
                  {SITE.instagramFollowers} {t.gallery.followers}
                </span>
              </span>
              <span className="flex h-12 shrink-0 items-center gap-2 rounded-full bg-ink px-4 text-xs font-extrabold uppercase tracking-wide text-white transition-colors duration-200 group-hover:bg-purple">
                <InstagramIcon className="h-4 w-4" /> <span className="max-[400px]:hidden">{t.gallery.follow}</span>
              </span>
            </a>
          </Reveal>
        </div>

        <div className="no-scrollbar -mx-3 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-3 py-3 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0 lg:grid-cols-6">
          {IG_POSTS.map((p, i) => (
            <Reveal key={p.href} delay={i * 60} className="w-[58%] shrink-0 snap-center sm:w-auto">
              <a href={p.href} target="_blank" rel="noopener" className="tilt group relative block aspect-[9/16] overflow-hidden rounded-tile bg-violet" style={tilt(i % 2 ? 2 : -2)}>
                <Image src={p.image} alt={lang === "ru" ? p.ru : p.uz} fill placeholder="blur" sizes="(min-width: 1024px) 200px, (min-width: 640px) 33vw, 58vw" className="object-cover" />
                <span className="absolute right-2.5 top-2.5 grid h-9 w-9 place-items-center rounded-full border-2 border-ink bg-white text-ink">
                  <Play className="h-3.5 w-3.5 fill-current" />
                </span>
                <span className="absolute inset-x-2.5 bottom-2.5 rounded-[0.9rem] border-2 border-ink bg-white px-3 py-2 text-center text-xs font-extrabold uppercase leading-tight text-ink">
                  {lang === "ru" ? p.ru : p.uz}
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
