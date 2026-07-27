const TelegramBot = require('node-telegram-bot-api');

const token = '8805238381:AAFJW1tb5SzZtOgzFqKgnvrAxgJD09y6Fzw';
const bot = new TelegramBot(token, { polling: true });

const NODES = {
    ltc: "https://go.getblock.io/e2e5ac46eb734e0fbba0532778da9ce6",
    sol: "https://shared.us-east-1.getblock.io/fc130c52a9ca4d0cbed2ef24f1046b2e",
    ton: "https://go.getblock.io/09cf208dc6b34b9b98200d5b794401b1",
    trx: "https://shared.us-east-1.getblock.io/1eb8a61db7fd4362b398235aa53ff347",
    bsc: "https://shared.us-east-1.getblock.io/77874a83d05f47708347328b7a2a7316"
};

bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id;
    const userId = msg.from.id;
    const userApiKey = "nvp_live_" + Buffer.from(userId.toString()).toString('base64');

    bot.sendMessage(chatId, 
        `🚀 *¡Bienvenido a NovaPay Wallet & Swap!*\n\n` +
        `Plataforma descentralizada multicadena.\n` +
        `ID de Usuario: \`${userId}\`\n\n` +
        `🔑 *Tu Token API B2B:* \`${userApiKey}\`\n\n` +
        `Usa /wallet para ver tus balances o /deposit para fondear.`,
        { parse_mode: "Markdown" }
    );
});

bot.onText(/\/wallet/, (msg) => {
    const chatId = msg.chat.id;
    bot.sendMessage(chatId, "💰 *Tu Billetera NovaPay*\n\nUSDT: 0.00\n$NVT: 1,000.00 (Airdrop inicial)\nTON / TRX / BSC: Conectado a nodos GetBlock.", { parse_mode: "Markdown" });
});

console.log('Bot NovaPay ejecutándose correctamente...');
