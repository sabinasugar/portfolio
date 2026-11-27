# Портфолио — контекст

Сайт-портфолио Sabina Mashkova (Senior Communication Designer, Travelpayouts).
Восстановлен из локальной сессии «Сборка портфолио».

## Цель и аудитория
- Сайт нужен и для поиска работы in-house, и для фриланс-заказчиков.
- Живёт в Сербии → рынок международный/европейский, удалёнка; основной язык сайта — английский.

## Материалы
- CV: `reference/cv-international-en.pdf` (4+ года; Travelpayouts/Aviasales, Curves — Yandex Education и Nebius Academy, Pragmatica — Yandex, Tinkoff, Alfa-Bank). На сайте сейчас написано «3+ years» — расходится с CV.
- Презентация с кампейнами в Figma: https://www.figma.com/deck/vWgVAmk6FXxoVTeTY7kUYI/portfolio — аккаунт Figma, подключённый к Claude (mashkovasabina@gmail.com), пока не имеет к ней доступа.
- Все проекты (исходники): https://www.figma.com/design/KSxxfRZPGuTMNMIkzsy8yH/portfolio
- Структура сайта v1 (схема + вайрфреймы Home, Case, Info, Personal): страница «Structure v1» в https://www.figma.com/design/zxcLmdsgZInFazG84EFy6l — v1 — гибрид сетка → страницы кейсов. Сабина не хочет отдельную страницу на каждый рабочий проект → v2 на той же странице: вариант A (одна длинная страница с липким индексом, проект = модуль) и B (сетка + панель поверх, у панели свой адрес #project); вкладка Posters с выставками. **Выбран вариант B** (сетка обложек + панель поверх, у панели свой адрес #project) — Figma node 12:131.

- Визуальные направления v1: страница «Design v1» в https://www.figma.com/design/zxcLmdsgZInFazG84EFy6l — A · Quiet gallery (core-method, Onest), B · Index (usualsanya, Inter), C · Color (therodina + whatthe.link, Unbounded + Golos Text). Для каждого: главная Work + открытый проект DimBet. Картинки взяты из Figma-файла с проектами. **Выбрано A · Quiet gallery** (frames 17:16 Work, 17:104 панель DimBet); В A добавлены идеи из alexrevenoc/korolev: местное время в шапке, подпись компании над карточками, теги в панели, страница Info (frame 31:16: манифест со смешанным шрифтом Onest + Instrument Serif Italic, жирные цифры, How I work, Tools, Experience, Featured). Сабина дальше дорабатывает в Figma руками — потом переносим в код. Шрифт во всех фреймах A — Inter (Regular / Medium / Semi Bold / Italic); на сайте подключаем Inter с Google Fonts. Карточки: без названия — короткое пояснение + теги-таблетки (контур #DCDCD8, точка по типу: identity #7D8CF5, campaign #FF7A3D, social #2FB463, landing/report #1E4FE0, paid ads/localisation #E8352B, print/merch #E5B300). Полировка по скиллу unslop: без капса и курсива, текст 3 роли (#141414 / #4A4A4A / #8C8C8C), отступы на сетке 4px, картинки и карточки без скруглений (0), при наведении скругляются до 16px (200 ms ease-out, компонент «Cover · hover» 54:5652); теги — таблетки. Серии постов в панелях показываются каруселью: подпись «Instagram carousel · 4:5 · N slides», лента с обрезанным краем, счётчик 1/N, точки. Шкала кеглей (выбор Сабины): 12 / 20 / 24 / 60 + монограмма 260.
- User flow для варианта A: страница «User flow» в https://www.figma.com/design/zxcLmdsgZInFazG84EFy6l (входы → Work → панель проекта → Info/Posters → цели: написать / скачать CV; пути нанимателя и заказчика).
- Внутренние страницы (панели) для всех проектов в стиле A: на «Design v1» ряд y=1700 — Best Shot, State of the Industry, Digital Garden, Events & Merch, Easter Egg Hunt, Valentines, Serene Gallery (+ DimBet 17:104). Картинки — клоны фреймов со страницы «Portfolio» (43:38). Black Friday — нет материалов. Тексты — черновики. Футер с монограммой SM Сабине не нравится — ждём её идеи, не трогаем.
- **Сайт собран по варианту A** (index.html — Work + панели проектов по адресу #slug, info.html). Картинки — экспорт исходных фреймов из Figma в images/projects/<slug>/ (WebP). Posters пока не в навигации (нет страницы и материалов). Футер без монограммы SM — ждём идей Сабины. Контакты: email и CV (cv.pdf); Telegram/LinkedIn/Instagram — нужны ссылки.

## Направление
- База — минимализм [usualsanya.site](https://usualsanya.site): фиксированный сайдбар-индекс слева, тонкий шрифт, чёрно-белое, одна длинная страница.
- Ещё референсы (ещё не разобраны — сайты недоступны из облачной среды): [mashaplotnikova.com](https://mashaplotnikova.com/), [core-method.studio](https://core-method.studio/) (нравится весь сайт целиком; разобран по скриншотам), [museumbrotundkunst.de](https://museumbrotundkunst.de/) (нравится дизайн), [choquelegoff.com](https://www.choquelegoff.com/).
- Продуктовые референсы (нравятся, но это продуктовый дизайн): [v-a-d-i-m.ru](https://v-a-d-i-m.ru/), [anastasia-burmistrova.ru](https://www.anastasia-burmistrova.ru/), [multi-designer-valeria — кейс Flo](https://multi-designer-valeria.framer.website/case-flo), [alexrevenoc.framer.website](https://alexrevenoc.framer.website/), [korolev.uk](https://www.korolev.uk/) (оба разобраны, скриншоты в reference/refs).
- Точечные детали можно брать из: [therodina.com](https://www.therodina.com/) (акцентные цвета проектов), [bakkenbaeck.com](https://bakkenbaeck.com/) (сдержанность, подписи), [whatthe.link](https://whatthe.link/links.php?category=art) (простота).
- Структура — по презентации (`reference/presentation-page-*.jpg`), но слайды не используются как обложки.

## Договорённости
- Не начинать верстку/редизайн без явной команды — сначала ждать референсы.
- Контакты пока не показываем («Contacts coming soon»).

## Открытые задачи
- Новые проекты: Black Friday (айдентика с локализацией на разные страны), Serene Gallery (приглашения, вне TP, их много). Нужны материалы.
- Вкладка Posters: постеры + список выставок (год, название, площадка, город) — нужен список от Сабины.
- Галерея картинок в проектах скучная (просто flex-ряд) — ждём референсы, затем переделать.
- DimBet и три Merch — пока кадры вырезаны из слайдов презентации; заменить на оригиналы, когда будут папки.
- Best Shot / Digital Garden / State of Travel восстановлены из превью прошлой сессии — возможно, ниже разрешением, чем оригиналы.

## Картинки
- Все картинки сайта в WebP (качество 80). Новые PNG/JPG в `images/` переводятся командой `python3 tools/to_webp.py` — она же обновляет ссылки в `index.html`.

## Поведение посетителей и правки (best practices)
Ресерч: рекрутер тратит на портфолио минуты, первое впечатление складывается за доли секунды, внимание сосредоточено в первом экране; кейс сначала читают по сути (задача, роль, результат), потом листают визуал. Back должен закрывать оверлей, а не уводить с сайта.
- Первый экран: компактнее hero, работы видны сразу; статус «Open to work».
- Порядок: сильные проекты первыми, Black Friday (Soon) — последним.
- В проекте: суть и идея перед картинками; в мете Best Shot — результат (Engagement up to 5×).
- Конец проекта: «Next: <проект> →» и «Want something like this? Write to me».
- Contact в навигации (mailto).
- Панель: Back закрывает её, Prev/Next не засоряют историю, прямые ссылки #slug работают, фон inert (доступность).
- Нужно от Сабины: цифры по каждому проекту, роль в каждом, ссылки (LinkedIn/Telegram/Instagram), возможно сократить до 5–6 сильнейших.
