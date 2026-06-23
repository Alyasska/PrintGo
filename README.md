# PrintGo

Лендинг типографии **PrintGo** (Астана) — DTF и UV-DTF печать, брендирование текстиля и сувенирной продукции.

Статический сайт без сборки: один `index.html`, `styles.css`, `main.js`, шрифты и изображения. Деплоится на GitHub Pages.

## Стек
- Чистый HTML / CSS / JS (без фреймворков и build-шага)
- Шрифты **Unbounded** + **Onest** (self-hosted, variable, subset: latin + cyrillic)
- Анимации на CSS + IntersectionObserver, с уважением к `prefers-reduced-motion`

## Локальный просмотр
```bash
cd site
python3 -m http.server 8000
# открыть http://localhost:8000
```

## Что ещё нужно (данные от заказчика)
- [ ] Реальные фото: цех / оборудование (3 слота в секции «Оборудование») и hero-макрофото плёнки/рулона
- [ ] Подтвердить телефон WhatsApp, Instagram, адрес и часы работы
- [ ] При желании — 3D-тур / 3D-модели оборудования (заглушка «скоро» уже в макете)

Места под фото отмечены классом `.img-slot` — замена на `<img>` делается в одну строку.

## Структура
```
site/
├── index.html
├── styles.css
├── main.js
├── favicon.svg
├── .nojekyll
└── assets/
    ├── fonts/   # 6× woff2 (Unbounded + Onest, subset)
    └── img/     # equipment-dtf.jpg
```
