# Яндекс Маркет

Проект создан для практики по верстке Яндекс Маркета на Next.js. Цель проекта - изучить подходы фронтенда, архитектуру по принципам FSD.

## Стек технологий

- Next.js
- React
- TypeScript
- Tailwind CSS

## Как запустить

```bash
cd frontend
npm install
npm run dev
```

Далее откройте http://localhost:3000 (http://localhost:3000).

## Структура

```
frontend/src/
├── app/         # роутинг, лейаут, глобальные стили
├── widgets/     # составные блоки (Header, HeaderNavigation, BannerCarousel, и т.д. )
├── shared
|   └── ui       # переиспользуемые UI-компоненты (Button, Logo, SearchBar, HeaderMenu)
|   └── mocks    # массив products
└── assets/      # изображения и иконки
└── entities/    # бизнес-сущности
```
