# Seafood Delivery Platform

Монорепозиторий с раздельными `frontend` (Next.js + TailwindCSS) и `backend` (Express + Prisma + PostgreSQL).

## Что реализовано

- Публичная витрина без авторизации.
- Категории, товары, баннеры.
- Корзина и оформление заказа:
  - имя
  - номер телефона
  - выбор: самовывоз или доставка
  - для доставки: адрес и оплата (наличные или карта курьеру)
- Скрытая админ-авторизация (`/admin/login`) и админ-панель (`/admin`).
- CRUD для категорий, товаров и баннеров.
- Защита API: `helmet`, `cors`, `express-rate-limit`, `zod`-валидация, `httpOnly` cookie, JWT.

## Запуск через Docker

```bash
docker compose up --build
```

Сервисы:
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:4000`
- PostgreSQL: `localhost:5432`

По умолчанию админ:
- login: `admin`
- password: `admin12345`

## Локальный запуск без Docker

1. Backend:
```bash
cd backend
cp .env.example .env
npx prisma generate
npx prisma db push
npm run prisma:seed
npm run dev
```

2. Frontend:
```bash
cd frontend
cp .env.local.example .env.local
npm run dev
```

## Архитектура

- `frontend`: UI и взаимодействие с API.
- `backend`: бизнес-логика, авторизация админа, заказы, CRUD.
- `postgres`: хранилище данных.

## Что улучшить дальше

- Добавить загрузку изображений в S3/Cloudinary вместо URL вручную.
- Добавить роли/аудит действий админа.
- Вынести обработку платежей в онлайн-эквайринг.
- Добавить e2e-тесты и мониторинг ошибок.
- Добавить Telegram/Email уведомления о новых заказах.
# site
