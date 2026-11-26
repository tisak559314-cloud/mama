import { Droplets, Feather, GraduationCap, Hand, Layers, Sparkles, Sun, Zap, type LucideIcon } from "lucide-react";
import type { Service } from "./supabase";

export type CategoryKey = "cleansing" | "care" | "peels" | "pigment" | "laser" | "hardware" | "massage" | "training";

export const CATEGORIES: { key: CategoryKey; ru: string; uz: string; descRu: string; descUz: string; icon: LucideIcon }[] = [
  { key: "cleansing", ru: "Чистки лица", uz: "Yuz tozalash", descRu: "Комбинированная, ультразвуковая и атравматичная чистка", descUz: "Kombinatsiyalangan, ultratovushli va atravmatik tozalash", icon: Sparkles },
  { key: "care", ru: "Уход", uz: "Parvarish", descRu: "Увлажнение, питание и восстановление по типу кожи", descUz: "Teri turiga mos namlantirish, oziqlantirish va tiklash", icon: Droplets },
  { key: "peels", ru: "Пилинги", uz: "Pilinglar", descRu: "Обновление кожи, ровный тон и гладкая текстура", descUz: "Terini yangilash, tekis rang va silliq tekstura", icon: Layers },
  { key: "pigment", ru: "Пигментация и ремувер", uz: "Pigmentatsiya va remuver", descRu: "Осветление пятен и удаление неудачного татуажа", descUz: "Dog'larni oqartirish va muvaffaqiyatsiz tatuajni ketkazish", icon: Sun },
  { key: "laser", ru: "Лазерная эпиляция", uz: "Lazer epilyatsiya", descRu: "Гладкая кожа без раздражения и вросших волос", descUz: "Tirnalish va o'sib kirgan tuklarsiz silliq teri", icon: Feather },
  { key: "hardware", ru: "Аппаратная косметология", uz: "Apparat kosmetologiyasi", descRu: "Микротоки, RF-лифтинг, микронидлинг", descUz: "Mikrotoklar, RF-lifting, mikronidling", icon: Zap },
  { key: "massage", ru: "Массаж лица", uz: "Yuz massaji", descRu: "Классический, скульптурный и буккальный", descUz: "Klassik, haykaltaroshlik va bukkal massaj", icon: Hand },
  { key: "training", ru: "Обучение", uz: "O'qitish", descRu: "Курсы и мастер-классы для косметологов", descUz: "Kosmetologlar uchun kurslar va master-klasslar", icon: GraduationCap },
];

type Seed = Omit<Service, "id" | "active" | "sort" | "description_ru" | "description_uz"> & { description_ru?: string; description_uz?: string };

// Starting price list — placeholder prices based on Tashkent market ranges (2025–2026); confirm with the cosmetologist.
// Shown until the `services` table in Supabase has rows; after that, prices are edited in /admin.
export const SEED_SERVICES: Seed[] = [
  { category: "cleansing", name_ru: "Комбинированная чистка лица", name_uz: "Kombinatsiyalangan yuz tozalash", price_from: 400000, price_to: null, duration_min: 90, popular: true, description_ru: "Ультразвук + мануальная чистка, маска и уход", description_uz: "Ultratovush + qo'lda tozalash, niqob va parvarish" },
  { category: "cleansing", name_ru: "Ультразвуковая чистка", name_uz: "Ultratovushli tozalash", price_from: 300000, price_to: null, duration_min: 60, popular: false },
  { category: "cleansing", name_ru: "Атравматичная (энзимная) чистка", name_uz: "Atravmatik (enzimli) tozalash", price_from: 450000, price_to: null, duration_min: 60, popular: false, description_ru: "Для чувствительной и тонкой кожи", description_uz: "Sezgir va yupqa teri uchun" },
  { category: "cleansing", name_ru: "Чистка спины", name_uz: "Orqa tozalash", price_from: 500000, price_to: null, duration_min: 90, popular: false },

  { category: "care", name_ru: "Уходовая процедура по типу кожи", name_uz: "Teri turiga mos parvarish", price_from: 350000, price_to: null, duration_min: 60, popular: false },
  { category: "care", name_ru: "Увлажняющий уход с альгинатной маской", name_uz: "Alginat niqobli namlovchi parvarish", price_from: 300000, price_to: null, duration_min: 50, popular: false },
  { category: "care", name_ru: "Карбокситерапия", name_uz: "Karboksiterapiya", price_from: 350000, price_to: null, duration_min: 40, popular: false, description_ru: "Насыщение кожи кислородом, свежий цвет лица", description_uz: "Terini kislorod bilan to'yintirish, yangi rang" },

  { category: "peels", name_ru: "Миндальный пилинг", name_uz: "Bodom pilingi", price_from: 400000, price_to: null, duration_min: 40, popular: false },
  { category: "peels", name_ru: "Гликолевый пилинг", name_uz: "Glikol pilingi", price_from: 400000, price_to: null, duration_min: 40, popular: false },
  { category: "peels", name_ru: "Пилинг Джесснера", name_uz: "Jessner pilingi", price_from: 550000, price_to: null, duration_min: 45, popular: false },
  { category: "peels", name_ru: "PRX-T33 (безынъекционная биоревитализация)", name_uz: "PRX-T33 (in'eksiyasiz biorevitalizatsiya)", price_from: 700000, price_to: null, duration_min: 40, popular: true },

  { category: "pigment", name_ru: "Процедура против пигментации", name_uz: "Pigment dog'lariga qarshi muolaja", price_from: 500000, price_to: null, duration_min: 60, popular: true, description_ru: "Осветление пятен, выравнивание тона кожи", description_uz: "Dog'larni oqartirish, teri rangini tekislash" },
  { category: "pigment", name_ru: "Удаление перманента ремувером (1 зона)", name_uz: "Doimiy pardozni remuver bilan ketkazish (1 zona)", price_from: 400000, price_to: null, duration_min: 40, popular: false },

  { category: "laser", name_ru: "Лазерная эпиляция: подмышки", name_uz: "Lazer epilyatsiya: qo'ltiq osti", price_from: 150000, price_to: null, duration_min: 15, popular: false },
  { category: "laser", name_ru: "Лазерная эпиляция: руки полностью", name_uz: "Lazer epilyatsiya: qo'llar to'liq", price_from: 400000, price_to: null, duration_min: 40, popular: true },
  { category: "laser", name_ru: "Лазерная эпиляция: голени", name_uz: "Lazer epilyatsiya: boldir", price_from: 350000, price_to: null, duration_min: 40, popular: false },
  { category: "laser", name_ru: "Лазерная эпиляция: лицо", name_uz: "Lazer epilyatsiya: yuz", price_from: 200000, price_to: null, duration_min: 20, popular: false },

  { category: "hardware", name_ru: "Микротоковая терапия", name_uz: "Mikrotok terapiyasi", price_from: 350000, price_to: null, duration_min: 40, popular: false },
  { category: "hardware", name_ru: "RF-лифтинг", name_uz: "RF-lifting", price_from: 350000, price_to: null, duration_min: 45, popular: false },
  { category: "hardware", name_ru: "Микронидлинг (дермапен)", name_uz: "Mikronidling (dermapen)", price_from: 600000, price_to: null, duration_min: 60, popular: false },

  { category: "massage", name_ru: "Классический массаж лица", name_uz: "Klassik yuz massaji", price_from: 250000, price_to: null, duration_min: 40, popular: false },
  { category: "massage", name_ru: "Скульптурный массаж", name_uz: "Haykaltaroshlik massaji", price_from: 400000, price_to: null, duration_min: 60, popular: false },
  { category: "massage", name_ru: "Буккальный массаж", name_uz: "Bukkal massaj", price_from: 450000, price_to: null, duration_min: 60, popular: false },

  { category: "training", name_ru: "Мастер-класс", name_uz: "Master-klass", price_from: 2000000, price_to: null, duration_min: null, popular: false },
  { category: "training", name_ru: "Базовый курс косметолога-эстетиста", name_uz: "Kosmetolog-estetist bazaviy kursi", price_from: 6000000, price_to: null, duration_min: null, popular: false },
];

export const FALLBACK_SERVICES: Service[] = SEED_SERVICES.map((s, i) => ({
  id: `local-${i}`,
  description_ru: null,
  description_uz: null,
  ...s,
  active: true,
  sort: (i + 1) * 10,
}));
