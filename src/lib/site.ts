// Contact details and salon location. Source: Instagram @cosmetolog_dilmadam and Yandex Maps (org 59886802025).
export const SITE = {
  name: "DiLMadam Cosmetology",
  master: { ru: "Дилдора", uz: "Dildora" },
  phone: "+998909006031",
  phoneDisplay: "+998 90 900-60-31",
  telegram: "https://t.me/cosmetolog_dilmadam",
  telegramHandle: "@cosmetolog_dilmadam",
  instagram: "https://www.instagram.com/cosmetolog_dilmadam/",
  instagramHandle: "@cosmetolog_dilmadam",
  instagramFollowers: "47,5K",
  experienceYears: 15,
  salon: {
    name: "Santa Lucia",
    rating: "4,8",
    ratingCount: 45,
    lat: 41.318176,
    lon: 69.236078,
    yandexOrgId: "59886802025",
  },
  hours: { open: "09:00", close: "19:00" },
  // Distances from Yandex Maps
  metro: [
    { ru: "Чорсу", uz: "Chorsu", km: "1,0" },
    { ru: "Дружба народов", uz: "Xalqlar do'stligi", km: "1,1" },
    { ru: "Гафура Гуляма", uz: "G'afur G'ulom", km: "1,7" },
  ],
} as const;

const { lat, lon, yandexOrgId } = SITE.salon;

export const MAP_LINKS = {
  yandexEmbed: `https://yandex.uz/map-widget/v1/?ll=${lon}%2C${lat}&z=16&oid=${yandexOrgId}&ol=biz`,
  yandex: `https://yandex.uz/maps/org/santa_luchiya/${yandexOrgId}/`,
  yandexReviews: `https://yandex.uz/maps/org/santa_luchiya/${yandexOrgId}/reviews/`,
  google: `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`,
  twoGis: `https://2gis.uz/tashkent/geo/${lon},${lat}`,
  yandexGo: `https://3.redirect.appmetrica.yandex.com/route?end-lat=${lat}&end-lon=${lon}&appmetrica_tracking_id=1178268795219780156`,
};

// Booking slots offered on the site (salon is open 09:00–19:00).
export const TIME_SLOTS = ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"];
export const SLOT_GROUPS = [
  { key: "morning", slots: ["09:00", "10:00", "11:00"] },
  { key: "day", slots: ["12:00", "13:00", "14:00", "15:00"] },
  { key: "evening", slots: ["16:00", "17:00", "18:00"] },
] as const;

export function formatPrice(n: number) {
  return new Intl.NumberFormat("ru-RU").format(n).replace(/[  ]/g, " ");
}

export function priceLabel(from: number, to: number | null, lang: "ru" | "uz") {
  const cur = lang === "ru" ? "сум" : "so'm";
  return to ? `${formatPrice(from)} – ${formatPrice(to)} ${cur}` : `${formatPrice(from)} ${cur}`;
}

export function minPriceLabel(min: number, lang: "ru" | "uz") {
  return lang === "ru" ? `от ${formatPrice(min)} сум` : `${formatPrice(min)} so'mdan`;
}

export function countLabel(n: number, lang: "ru" | "uz") {
  if (lang === "uz") return `${n} ta muolaja`;
  const m10 = n % 10;
  const m100 = n % 100;
  const word = m10 === 1 && m100 !== 11 ? "процедура" : m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? "процедуры" : "процедур";
  return `${n} ${word}`;
}
