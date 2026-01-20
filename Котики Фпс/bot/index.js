import 'dotenv/config';
import { Telegraf, Markup } from 'telegraf';

const token = process.env.BOT_TOKEN;
const webAppUrl = process.env.WEBAPP_URL;

if (!token) {
  console.error('BOT_TOKEN is missing in .env');
  process.exit(1);
}

if (!webAppUrl) {
  console.error('WEBAPP_URL is missing in .env');
  process.exit(1);
}

const bot = new Telegraf(token);

bot.start(async (ctx) => {
  await ctx.reply(
    'Котики FPS — мини‑апп для стресс‑теста устройства. Жми кнопку ниже, чтобы открыть.',
    Markup.keyboard([
      [Markup.button.webApp('Открыть Котики FPS', webAppUrl)]
    ])
      .resize()
      .oneTime()
  );
});

bot.help(async (ctx) => {
  await ctx.reply('Нажми «Открыть Котики FPS», чтобы запустить мини‑апп.');
});

bot.on('message', async (ctx) => {
  await ctx.reply('Напиши /start, чтобы открыть мини‑апп.');
});

bot.launch();

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
