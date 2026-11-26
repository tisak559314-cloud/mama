# DiLMadam Cosmetology — сайт косметолога

Next.js 15 + Tailwind 4 + Supabase. Одностраничный сайт (RU/UZ) с прайс-листом, онлайн-записью, картой салона Santa Lucia и админ-панелью `/admin`.

## Запуск

```bash
npm install
npm run dev        # http://localhost:3000
```

Переменные окружения — в `.env.local` (шаблон: `.env.example`). В браузер попадает только publishable-ключ; secret-ключ сайту не нужен и в код не добавлен.

## Настройка Supabase (один раз)

1. Supabase Dashboard → **SQL Editor** → выполнить `supabase/schema.sql`, затем `supabase/seed.sql` (стартовый прайс). *Уже сделано для проекта utatyyqwrvtzzgwotpeg.*
2. **Authentication → Users → Add user**: email и пароль администратора, включить *Auto Confirm User*.
3. В SQL Editor: `insert into public.admins (email) values ('ваш@email') on conflict do nothing;`
4. Открыть `/admin` и войти. Цены редактируются во вкладке **Прайс-лист** и сразу видны на сайте.
5. Рекомендуется: **Authentication → Sign In / Providers → отключить «Allow new users to sign up»**.

### Миграция 002 (уже применена)

`supabase/002_laser_and_demo.sql` добавляет услуги лазерной эпиляции и 12 **демо-записей** для админки. Демо-записи помечены «демо», не занимают реальные слоты и удаляются одной кнопкой в `/admin` («Удалить демо-записи»).

## Контент

| Что | Где | Статус |
|---|---|---|
| Фото | `src/assets/ig/` | кадры из reels @cosmetolog_dilmadam |
| Отзывы | `src/lib/content.ts` → `MOCK_REVIEWS` | **вымышленные, заменить реальными до публикации** |
| Подбор по задаче | `src/lib/content.ts` → `CONCERNS` | сопоставление задач и процедур по названию |
| Цены | Supabase `services` (правятся в `/admin`) | ориентировочные, подтвердить у мастера |

## Уведомления в Telegram (необязательно)

Создать бота у @BotFather, написать ему любое сообщение, узнать свой chat id (например, через @userinfobot) и заполнить `TELEGRAM_BOT_TOKEN` и `TELEGRAM_CHAT_ID`. Каждая новая заявка придёт сообщением.

## Что где

| Файл | Назначение |
|---|---|
| `src/lib/site.ts` | телефон, Telegram, Instagram, координаты салона, слоты времени |
| `src/lib/i18n.tsx` | все тексты сайта на RU и UZ |
| `src/lib/services.ts` | категории и стартовый прайс (используется, пока в базе нет услуг) |
| `src/lib/content.ts` | фото, подбор по задаче, лента Instagram, демо-отзывы |
| `src/app/api/booking/route.ts` | приём заявок + уведомление в Telegram |
| `src/app/admin/page.tsx` | админ-панель: записи, статусы, заметки, прайс |
| `supabase/schema.sql` | таблицы, RLS-политики, realtime |

## Безопасность

- Посетители могут только **создать** заявку; читать записи может только email из таблицы `admins` (RLS).
- Свободные слоты отдаются функцией `busy_slots` без персональных данных.
- Один и тот же слот нельзя занять двумя активными заявками (уникальный индекс).
