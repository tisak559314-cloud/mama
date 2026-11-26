import type { StaticImageData } from "next/image";
import { Droplets, Feather, Hourglass, PenLine, Sparkles, Sun, SunDim, type LucideIcon } from "lucide-react";
import portrait from "@/assets/ig/portrait.jpg";
import facial from "@/assets/ig/facial.jpg";
import remover from "@/assets/ig/remover.jpg";
import laser from "@/assets/ig/laser.jpg";
import consultation from "@/assets/ig/consultation.jpg";
import cabinet from "@/assets/ig/cabinet.jpg";

export const PHOTOS = { portrait, facial, remover, laser, consultation, cabinet };

/* ───────── Concern-based navigator: matches procedures by name (case-insensitive) ───────── */
export type Concern = {
  key: string;
  icon: LucideIcon;
  image: StaticImageData;
  ru: { t: string; d: string };
  uz: { t: string; d: string };
  match: string[];
};

export const CONCERNS: Concern[] = [
  {
    key: "acne",
    icon: Sparkles,
    image: facial,
    ru: { t: "Акне и чёрные точки", d: "Глубокое очищение пор и кислотные пилинги уменьшают воспаления и выравнивают рельеф кожи." },
    uz: { t: "Akne va qora nuqtalar", d: "G'ovaklarni chuqur tozalash va kislotali pilinglar yallig'lanishni kamaytiradi va teri relyefini tekislaydi." },
    match: ["комбинированная чистка", "ультразвуковая", "миндальный", "джесснер"],
  },
  {
    key: "pigment",
    icon: Sun,
    image: portrait,
    ru: { t: "Пигментные пятна и постакне", d: "Подбираю препараты, которые осветляют пятна и выравнивают тон. Работаем курсом, с домашним уходом и SPF." },
    uz: { t: "Pigment dog'lari va postakne", d: "Dog'larni oqartiradigan va rangni tekislaydigan preparatlarni tanlayman. Kurs, uy parvarishi va SPF bilan ishlaymiz." },
    match: ["пигментац", "prx", "миндальный", "гликолев"],
  },
  {
    key: "dull",
    icon: SunDim,
    image: facial,
    ru: { t: "Тусклый, уставший цвет лица", d: "Карбокситерапия, мягкие пилинги и уход возвращают коже свежесть и сияние." },
    uz: { t: "Xira, charchagan yuz rangi", d: "Karboksiterapiya, yumshoq pilinglar va parvarish teriga yangilik va tiniqlik qaytaradi." },
    match: ["карбокси", "гликолев", "альгинат", "prx"],
  },
  {
    key: "aging",
    icon: Hourglass,
    image: consultation,
    ru: { t: "Потеря тонуса и морщины", d: "Аппаратные методики и массаж лица подтягивают овал и улучшают качество кожи без инъекций." },
    uz: { t: "Tonus yo'qolishi va ajinlar", d: "Apparat usullari va yuz massaji in'eksiyasiz yuz ovalini tortadi va teri sifatini yaxshilaydi." },
    match: ["rf-лифтинг", "микроток", "скульптур", "буккальн", "микронидлинг"],
  },
  {
    key: "dry",
    icon: Droplets,
    image: facial,
    ru: { t: "Сухость и обезвоженность", d: "Увлажняющие уходы восстанавливают защитный барьер кожи и снимают чувство стянутости." },
    uz: { t: "Quruqlik va suvsizlanish", d: "Namlovchi parvarish teri himoya to'sig'ini tiklaydi va tortishish hissini yo'qotadi." },
    match: ["увлажняющ", "уходовая процедура", "prx"],
  },
  {
    key: "hair",
    icon: Feather,
    image: laser,
    ru: { t: "Нежелательные волосы", d: "Лазерная эпиляция на современном аппарате — гладкая кожа без раздражения и вросших волос." },
    uz: { t: "Keraksiz tuklar", d: "Zamonaviy apparatda lazer epilyatsiya — tirnalish va o'sib kirgan tuklarsiz silliq teri." },
    match: ["лазерная эпиляция"],
  },
  {
    key: "pmu",
    icon: PenLine,
    image: remover,
    ru: { t: "Неудачный татуаж", d: "Ремувер бережно выводит пигмент перманентного макияжа бровей и губ — без шрамов и ожогов." },
    uz: { t: "Muvaffaqiyatsiz tatuaj", d: "Remuver qosh va lablar doimiy pardozi pigmentini chandiq va kuyishsiz ehtiyotkorlik bilan chiqaradi." },
    match: ["ремувер"],
  },
];

/* ───────── Instagram: real reels from @cosmetolog_dilmadam (frames captured from the videos) ───────── */
export const IG_POSTS: { image: StaticImageData; href: string; ru: string; uz: string; pos?: string }[] = [
  { image: facial, href: "https://www.instagram.com/p/Dej5QqGBaq3/", ru: "Уходовая процедура", uz: "Parvarish muolajasi" },
  { image: remover, href: "https://www.instagram.com/p/DepC7H6hk-Y/", ru: "Ремувер: брови", uz: "Remuver: qoshlar" },
  { image: laser, href: "https://www.instagram.com/p/DecK2A-hNs2/", ru: "Лазерная эпиляция", uz: "Lazer epilyatsiya" },
  { image: consultation, href: "https://www.instagram.com/p/DezU5vBBwrp/", ru: "Мастер-класс REMUVER", uz: "REMUVER master-klassi" },
  { image: portrait, href: "https://www.instagram.com/p/DeE_H72ByU1/", ru: "О порах и текстуре кожи", uz: "Teri g'ovaklari haqida" },
  { image: cabinet, href: "https://www.instagram.com/p/DeMtlSqhxot/", ru: "Кабинет DiLMadam", uz: "DiLMadam kabineti" },
];

/* ───────── DEMO REVIEWS — placeholder content, NOT real clients. Replace with real reviews before publishing. ───────── */
export const MOCK_REVIEWS: { name: string; service: { ru: string; uz: string }; date: { ru: string; uz: string }; ru: string; uz: string }[] = [
  {
    name: "Малика",
    service: { ru: "Комбинированная чистка", uz: "Kombinatsiyalangan tozalash" },
    date: { ru: "октябрь 2026", uz: "oktabr 2026" },
    ru: "Кожа чистая и ровная, на следующий день никаких покраснений. Дилдора всё объясняет и подбирает домашний уход — чувствуется опыт.",
    uz: "Teri toza va tekis, ertasi kuni hech qanday qizarish yo'q. Dildora hammasini tushuntiradi va uy parvarishini tanlab beradi — tajriba sezilib turadi.",
  },
  {
    name: "Нигора",
    service: { ru: "Процедура против пигментации", uz: "Pigmentatsiyaga qarshi muolaja" },
    date: { ru: "октябрь 2026", uz: "oktabr 2026" },
    ru: "Пятна после лета заметно посветлели уже после курса. Очень бережный подход, чистый и уютный кабинет.",
    uz: "Yozdan keyingi dog'lar kursdan so'ng sezilarli oqardi. Juda ehtiyotkor yondashuv, toza va shinam kabinet.",
  },
  {
    name: "Шахноза",
    service: { ru: "Ремувер", uz: "Remuver" },
    date: { ru: "сентябрь 2026", uz: "sentabr 2026" },
    ru: "Выводила старый татуаж бровей. Пигмент уходит аккуратно, всё быстро заживает. Спасибо за терпение и честные рекомендации!",
    uz: "Eski qosh tatuajini ketkazdim. Pigment ehtiyotkorlik bilan chiqyapti, hammasi tez bitadi. Sabr va halol tavsiyalar uchun rahmat!",
  },
  {
    name: "Камила",
    service: { ru: "Лазерная эпиляция", uz: "Lazer epilyatsiya" },
    date: { ru: "сентябрь 2026", uz: "sentabr 2026" },
    ru: "После первых процедур волос стало заметно меньше, раздражения нет. Удобно, что можно записаться онлайн на свободное время.",
    uz: "Birinchi muolajalardan keyin tuklar sezilarli kamaydi, tirnalish yo'q. Bo'sh vaqtga onlayn yozilish mumkinligi juda qulay.",
  },
  {
    name: "Гулнора",
    service: { ru: "Мастер-класс", uz: "Master-klass" },
    date: { ru: "август 2026", uz: "avgust 2026" },
    ru: "Прошла мастер-класс по ремуверу: много практики, все нюансы разобрали на моделях. Рекомендую начинающим косметологам.",
    uz: "Remuver bo'yicha master-klassdan o'tdim: amaliyot ko'p, barcha nozikliklar modellarda ko'rib chiqildi. Yangi boshlovchilarga tavsiya qilaman.",
  },
  {
    name: "Дильноза",
    service: { ru: "PRX-T33", uz: "PRX-T33" },
    date: { ru: "август 2026", uz: "avgust 2026" },
    ru: "Делала PRX-T33 перед свадьбой сестры — кожа сияла, никакой реабилитации. Теперь хожу курсом.",
    uz: "Singlimning to'yidan oldin PRX-T33 qildirdim — teri yarqirab turdi, hech qanday tiklanish davrisiz. Endi kurs bilan qatnayman.",
  },
];
