const TelegramBot = require("node-telegram-bot-api");
const util = require("minecraft-server-util");

const TOKEN = "
8097734535:AAG1U33q_QxWBhOQcbr-Fn1qziJqpWtbw7I";

const HOST = "VornexX.aternos.me";
const PORT = 35458;

const bot = new TelegramBot(TOKEN, { polling: true });

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(
    msg.chat.id,
    "🎮 *VornexX SMP Bot*\n\nKomutlar:\n/ip\n/status\n/help",
    { parse_mode: "Markdown" }
  );
});

bot.onText(/\/help/, (msg) => {
  bot.sendMessage(
    msg.chat.id,
    "📋 *Komutlar*\n\n/ip - Sunucu IP\n/status - Sunucu durumu\n/help - Yardım",
    { parse_mode: "Markdown" }
  );
});

bot.onText(/\/ip/, (msg) => {
  bot.sendMessage(
    msg.chat.id,
    "🌐 IP: VornexX.aternos.me\n🔌 Port: 35458"
  );
});

bot.onText(/\/status/, async (msg) => {
  try {
    const result = await util.statusBedrock(HOST, PORT);

    bot.sendMessage(
      msg.chat.id,
      `🟢 Sunucu Açık

👥 Oyuncular: ${result.playersOnline}/${result.playersMax}
📌 MOTD: ${result.motd}`
    );
  } catch {
    bot.sendMessage(
      msg.chat.id,
      "🔴 Sunucu şu anda kapalı veya erişilemiyor."
    );
  }
});

console.log("Bot çalışıyor...");
