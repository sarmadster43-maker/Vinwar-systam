require('dotenv').config();
const { Client, GatewayIntentBits, ActivityType } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers,
    ]
});

// لیستی ئەو وشانەی کە دەتەوێت بۆتەکە ئۆتۆماتیکی نامەکانیان بسڕێتەوە
const badWords = ['وشە١', 'وشە٢', 'kar']; 

client.once('ready', () => {
    console.log(`✅ بۆتەکە سەرکەوتووانە کارا بوو وەک: ${client.user.tag}`);
    client.user.setActivity('Developing with VS Code', { type: ActivityType.Watching });
});

client.on('messageCreate', async (message) => {
    // ڕێگری لە وەڵامدانەوەی بۆتی تر یان خۆی
    if (message.author.bot) return;

    // پشکنین بۆ ئەوەی ئایا نامەکە هیچ وشەیەکی نەشیاوی تێدایە
    const containsBadWord = badWords.some(word => 
        message.content.toLowerCase().includes(word.toLowerCase())
    );

    if (containsBadWord) {
        try {
            // سڕینەوەی نامەکە
            await message.delete();
            
            // ناردنی ئاگادارییەک بۆ بەکارهێنەرەکە (دوای ٥ چرکە خۆی دەسڕێتەوە تا چاتەکە قەرەباڵغ نەبێت)
            const warningMsg = await message.channel.send(`⚠️ <@${message.author.id}>، خه به ر قه ده خه يه!`);
            setTimeout(() => warningMsg.delete().catch(() => {}), 5000);
        } catch (error) {
            console.error('خه به ر قه ده خه يه:', error);
        }
    }

    // فەرمانی تاقیکردنەوە
    if (message.content.toLowerCase() === '!ping') {
        await message.reply('🏓 Pong!');
    }
});

client.login(process.env.DISCORD_TOKEN);
