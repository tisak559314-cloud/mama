"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowUpRight, Star } from "lucide-react";

/* ───────── Card themes: flat fill + the text colour that passes contrast on it ───────── */
export const TONE = {
  white: "bg-white text-ink",
  violet: "bg-violet text-ink",
  "violet-soft": "bg-violet-soft text-ink",
  purple: "bg-purple text-white",
  yellow: "bg-yellow text-ink",
  "yellow-soft": "bg-yellow-soft text-ink",
  blue: "bg-blue text-ink",
  glacier: "bg-glacier text-ink",
  green: "bg-green text-ink",
  "green-soft": "bg-green-soft text-ink",
  orange: "bg-orange text-ink",
  black: "bg-ink text-white",
} as const;
export type Tone = keyof typeof TONE;

/** Full-width section card sitting on the black page. */
export const card = "relative overflow-clip rounded-card px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-28";
export const inner = "mx-auto w-full max-w-[80rem]";
export const label = "text-xs font-extrabold uppercase tracking-[0.08em]";
export const chip = (on: boolean) =>
  `inline-flex h-11 shrink-0 items-center gap-2 rounded-full border-2 border-ink px-4 text-sm font-bold transition-colors duration-200 ${
    on ? "bg-ink text-white" : "bg-white text-ink hover:bg-yellow"
  }`;

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${shown ? "in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/** Renders "*text*" segments as the accent: slanted caps in display headings, a sticker-plate in sub-headlines. */
export function Rich({ text, plate = false }: { text: string; plate?: boolean }) {
  return (
    <>
      {text.split(/\*(.+?)\*/).map((part, i) =>
        i % 2 ? (
          plate ? (
            <span key={i} className="plate">
              {part}
            </span>
          ) : (
            <em key={i}>{part}</em>
          )
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

export function Title({
  text,
  size = "ml",
  center = false,
  className = "",
}: {
  text: string;
  size?: "l" | "ml" | "m";
  center?: boolean;
  className?: string;
}) {
  return (
    <Reveal className={`${center ? "text-center" : ""} ${className}`}>
      <h2 className={`d d-${size} text-balance`}>
        <Rich text={text} />
      </h2>
    </Reveal>
  );
}

/* ───────── Flip button (styles: globals.css → .btn) ───────── */
type BtnProps = {
  children: ReactNode;
  variant?: "dark" | "light" | "accent";
  accent?: Tone;
  size?: "sm" | "md" | "lg";
  className?: string;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  ariaLabel?: string;
};

export function Btn({ children, variant = "dark", accent = "yellow", size = "md", className = "", href, external, onClick, type = "button", disabled, ariaLabel }: BtnProps) {
  const cls = `btn btn--${variant} ${size === "md" ? "" : `btn--${size}`} ${className}`;
  const style = { "--btn-accent": `var(--${accent})` } as CSSProperties;
  const faces = (
    <>
      <span className="btn__face btn__front">{children}</span>
      <span className="btn__face btn__back" aria-hidden>
        {children}
      </span>
    </>
  );
  if (href) {
    return (
      <a href={href} onClick={onClick} className={cls} style={style} aria-label={ariaLabel} {...(external ? { target: "_blank", rel: "noopener" } : {})}>
        {faces}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={cls} style={style} aria-label={ariaLabel}>
      {faces}
    </button>
  );
}

/** Round arrow that turns on hover of the parent `.group`. */
export function ArrowDot({ className = "" }: { className?: string }) {
  return (
    <span
      className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-ink bg-white text-ink transition-[rotate,background-color] duration-500 ease-[var(--ease-bounce)] group-hover:rotate-45 group-hover:bg-yellow ${className}`}
    >
      <ArrowUpRight className="h-5 w-5" strokeWidth={2.5} />
    </span>
  );
}

export function Stars({ className = "h-4 w-4", fill = "fill-yellow" }: { className?: string; fill?: string }) {
  return (
    <span className="flex gap-0.5" aria-hidden>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} className={`${className} ${fill} text-ink`} strokeWidth={2} />
      ))}
    </span>
  );
}

/* ───────── Stickers: flat fill, black outline, dark offset underlay ───────── */
const PETALS = [0, 60, 120, 180, 240, 300].map((a) => {
  const r = (a * Math.PI) / 180;
  return { cx: Math.round((50 + 27 * Math.cos(r)) * 10) / 10, cy: Math.round((50 + 27 * Math.sin(r)) * 10) / 10 };
});

const SHAPES = {
  spark: { fill: "var(--yellow)", body: <path d="M50 5C54 32 68 46 95 50 68 54 54 68 50 95 46 68 32 54 5 50 32 46 46 32 50 5Z" />, detail: null },
  heart: {
    fill: "var(--orange)",
    body: <path d="M50 90C22 68 6 50 6 31 6 17 17 7 30 7c9 0 16 5 20 12 4-7 11-12 20-12 13 0 24 10 24 24 0 19-16 37-44 59Z" />,
    detail: <path d="M22 30c0-6 4-10 9-11" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />,
  },
  drop: {
    fill: "var(--blue)",
    body: <path d="M50 5S17 44 17 63c0 18 14 31 33 31s33-13 33-31C83 44 50 5 50 5Z" />,
    detail: <path d="M33 62c0 9 5 15 13 17" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />,
  },
  smile: {
    fill: "var(--green)",
    body: <circle cx="50" cy="50" r="43" />,
    detail: (
      <g>
        <ellipse cx="36" cy="41" rx="4.5" ry="7" />
        <ellipse cx="64" cy="41" rx="4.5" ry="7" />
        <path d="M31 59q19 20 38 0" fill="none" stroke="#000" strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
  },
  flower: {
    fill: "#fff",
    body: (
      <g>
        {PETALS.map((p) => (
          <circle key={`${p.cx}-${p.cy}`} cx={p.cx} cy={p.cy} r="17" />
        ))}
      </g>
    ),
    detail: <circle cx="50" cy="50" r="13" fill="var(--yellow)" stroke="#000" strokeWidth="4" />,
  },
} as const;

export function Sticker({ kind, className = "", tilt = 0 }: { kind: keyof typeof SHAPES; className?: string; tilt?: number }) {
  const s = SHAPES[kind];
  return (
    <svg viewBox="-4 -4 108 116" className={`sticker pointer-events-none ${className}`} style={{ "--tilt": `${tilt}deg` } as CSSProperties} aria-hidden>
      <g transform="translate(0 8)" fill="#000" stroke="#000" strokeWidth="6" strokeLinejoin="round">
        {s.body}
      </g>
      <g fill="#000" stroke="#000" strokeWidth="6" strokeLinejoin="round">
        {s.body}
      </g>
      <g fill={s.fill}>{s.body}</g>
      {s.detail}
    </svg>
  );
}

export function TelegramIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M21.94 4.3a1.1 1.1 0 0 0-1.5-1.2L2.8 10.1c-.94.37-.92 1.7.03 2.04l4.47 1.6 1.7 5.36c.24.76 1.2.98 1.75.4l2.5-2.6 4.42 3.27c.66.49 1.6.12 1.76-.69L21.94 4.3ZM9.46 13.5l8.06-6.08c.15-.11.33.09.2.23l-6.6 7.02-.27 2.98-1.39-4.15Z" />
    </svg>
  );
}

export function InstagramIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
