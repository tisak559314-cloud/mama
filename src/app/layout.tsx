import type { Metadata, Viewport } from "next";
import { Manrope, Sofia_Sans_Extra_Condensed } from "next/font/google";
import { LangProvider } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import portrait from "@/assets/ig/portrait.jpg";
import "./globals.css";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin", "cyrillic"] });
const condensed = Sofia_Sans_Extra_Condensed({
  variable: "--font-condensed",
  subsets: ["latin", "cyrillic"],
  weight: ["800", "900"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: "DiLMadam Cosmetology — косметолог-эстетист в Ташкенте",
  description:
    "Косметолог-эстетист с медицинским образованием и стажем 15 лет. Чистки, пилинги, работа с пигментацией, ремувер, лазерная эпиляция. Салон Santa Lucia, Караташ 35. Онлайн-запись.",
  keywords: ["косметолог Ташкент", "чистка лица Ташкент", "пилинг Ташкент", "лазерная эпиляция Ташкент", "kosmetolog Toshkent", "DiLMadam"],
  openGraph: {
    title: "DiLMadam Cosmetology — косметолог в Ташкенте",
    description: "15 лет практики. Онлайн-запись, цены, адрес салона Santa Lucia.",
    type: "website",
    locale: "ru_RU",
    images: [{ url: portrait.src, width: portrait.width, height: portrait.height }],
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: SITE.name,
  telephone: SITE.phone,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "массив Караташ, 35",
    addressLocality: "Ташкент",
    addressRegion: "Шайхантахурский район",
    addressCountry: "UZ",
  },
  geo: { "@type": "GeoCoordinates", latitude: SITE.salon.lat, longitude: SITE.salon.lon },
  openingHours: "Mo-Su 09:00-19:00",
  sameAs: [SITE.instagram, SITE.telegram],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body className={`${manrope.variable} ${condensed.variable} font-sans antialiased`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
