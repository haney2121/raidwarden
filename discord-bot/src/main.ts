import 'dotenv/config';
import { JsonConfigStore } from './config/jsonStore.ts';
import { configManager } from './config/manager.ts';
import { startApi } from './server/index.ts';
import { bot } from '@/discordbot/index.ts';
import { Events } from 'discord.js';

async function main() {
  bot.once(Events.ClientReady, () => {
    console.log(`✅ Logged in as ${bot.user?.tag}!`);
    bot.guilds.cache.forEach((guild) => {
      console.log(`Bot is in: ${guild.name} (${guild.id})`);
    });
  });

  await bot.login(process.env.DISCORD_TOKEN);
}

new JsonConfigStore('data.json'); // folder "config"

await configManager.init();

startApi(bot);
main();
