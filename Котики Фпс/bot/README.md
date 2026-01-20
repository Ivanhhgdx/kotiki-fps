# Котики FPS — Telegram бот

Минимальный бот, который открывает Telegram Mini App (WebApp).

## Быстрый старт

1) Перейди в папку `bot`
2) Установи зависимости: `npm install`
3) Скопируй `.env.example` в `.env` и заполни:
   - `BOT_TOKEN` — токен от BotFather
   - `WEBAPP_URL` — HTTPS ссылка на `web/html/index.html`
4) Запуск: `npm start`

## Что делает бот
- `/start` отправляет кнопку «Открыть Котики FPS»
- `/help` показывает подсказку

## Важно
- WebApp должен быть доступен по HTTPS.
- Для продакшена лучше деплой на хостинг (Vercel/Netlify/GitHub Pages).
