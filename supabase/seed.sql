-- Starting price list. Runs only when the services table is empty.
insert into public.services (category, name_ru, name_uz, description_ru, description_uz, price_from, price_to, duration_min, popular, sort)
select category, name_ru, name_uz, description_ru, description_uz, price_from, price_to::integer, duration_min::integer, popular, sort from (values
  ('cleansing', 'Комбинированная чистка лица', 'Kombinatsiyalangan yuz tozalash', 'Ультразвук + мануальная чистка, маска и уход', 'Ultratovush + qo''lda tozalash, niqob va parvarish', 400000, null, 90, true, 10),
  ('cleansing', 'Ультразвуковая чистка', 'Ultratovushli tozalash', null, null, 300000, null, 60, false, 20),
  ('cleansing', 'Атравматичная (энзимная) чистка', 'Atravmatik (enzimli) tozalash', 'Для чувствительной и тонкой кожи', 'Sezgir va yupqa teri uchun', 450000, null, 60, false, 30),
  ('cleansing', 'Чистка спины', 'Orqa tozalash', null, null, 500000, null, 90, false, 40),
  ('care', 'Уходовая процедура по типу кожи', 'Teri turiga mos parvarish', null, null, 350000, null, 60, false, 50),
  ('care', 'Увлажняющий уход с альгинатной маской', 'Alginat niqobli namlovchi parvarish', null, null, 300000, null, 50, false, 60),
  ('care', 'Карбокситерапия', 'Karboksiterapiya', 'Насыщение кожи кислородом, свежий цвет лица', 'Terini kislorod bilan to''yintirish, yangi rang', 350000, null, 40, false, 70),
  ('peels', 'Миндальный пилинг', 'Bodom pilingi', null, null, 400000, null, 40, false, 80),
  ('peels', 'Гликолевый пилинг', 'Glikol pilingi', null, null, 400000, null, 40, false, 90),
  ('peels', 'Пилинг Джесснера', 'Jessner pilingi', null, null, 550000, null, 45, false, 100),
  ('peels', 'PRX-T33 (безынъекционная биоревитализация)', 'PRX-T33 (in''eksiyasiz biorevitalizatsiya)', null, null, 700000, null, 40, true, 110),
  ('pigment', 'Процедура против пигментации', 'Pigment dog''lariga qarshi muolaja', 'Осветление пятен, выравнивание тона кожи', 'Dog''larni oqartirish, teri rangini tekislash', 500000, null, 60, true, 120),
  ('pigment', 'Удаление перманента ремувером (1 зона)', 'Doimiy pardozni remuver bilan ketkazish (1 zona)', null, null, 400000, null, 40, false, 130),
  ('hardware', 'Микротоковая терапия', 'Mikrotok terapiyasi', null, null, 350000, null, 40, false, 140),
  ('hardware', 'RF-лифтинг', 'RF-lifting', null, null, 350000, null, 45, false, 150),
  ('hardware', 'Микронидлинг (дермапен)', 'Mikronidling (dermapen)', null, null, 600000, null, 60, false, 160),
  ('massage', 'Классический массаж лица', 'Klassik yuz massaji', null, null, 250000, null, 40, false, 170),
  ('massage', 'Скульптурный массаж', 'Haykaltaroshlik massaji', null, null, 400000, null, 60, false, 180),
  ('massage', 'Буккальный массаж', 'Bukkal massaj', null, null, 450000, null, 60, false, 190),
  ('training', 'Мастер-класс', 'Master-klass', null, null, 2000000, null, null, false, 200),
  ('training', 'Базовый курс косметолога-эстетиста', 'Kosmetolog-estetist bazaviy kursi', null, null, 6000000, null, null, false, 210)
) v(category, name_ru, name_uz, description_ru, description_uz, price_from, price_to, duration_min, popular, sort)
where not exists (select 1 from public.services);
