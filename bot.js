require("dotenv").config();
const { Telegraf } = require("telegraf");
const { getUser, addReferral } = require("./src/lib/db");

const bot = new Telegraf(process.env.BOT_TOKEN);

const BOT_USERNAME = process.env.BOT_USERNAME;
const APP_URL = process.env.NEXT_PUBLIC_APP_URL;

bot.start((ctx) => {
  const userId = ctx.from.id.toString();
  const referrerId = ctx.startPayload;

  getUser(userId);

  if (referrerId) {
    addReferral(userId, referrerId);
  }

  const referralLink = `https://t.me/${BOT_USERNAME}?start=${userId}`;

  ctx.reply(`👋 Welcome!\n\n🔗 Your referral link:\n${referralLink}`, {
    reply_markup: {
      inline_keyboard: [
        [
          {
            text: "🚀 Open Mini App",
            web_app: { url: APP_URL },
          },
        ],
      ],
    },
  });
});

bot.launch();
console.log("Bot running...");
