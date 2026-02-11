require("dotenv").config();
const { Telegraf } = require("telegraf");
const { getUser, addReferral } = require("./src/lib/db");

const bot = new Telegraf(process.env.BOT_TOKEN);
const BOT_USERNAME = process.env.BOT_USERNAME;

bot.start((ctx) => {
  const userId = ctx.from.id.toString();
  const referrerId = ctx.startPayload;

  getUser(userId);

  if (referrerId) {
    addReferral(userId, referrerId);
  }

  const referralLink = `https://t.me/${BOT_USERNAME}?start=${userId}`;

  ctx.reply(
    `👋 Welcome!\n\n` +
      `🔗 Your referral link:\n${referralLink}\n\n` +
      `Open the mini app from menu to earn!`,
  );
});

bot.launch();
console.log("Bot running...");
