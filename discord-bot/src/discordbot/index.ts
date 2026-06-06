import { Client, GatewayIntentBits, Collection, Partials } from 'discord.js';
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';
import { interactionCreateHandler } from './events/interactionCreate.ts';
import { messageUpdateHandler } from './events/messageUpdate.ts';

export const bot = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
  partials: [Partials.Message, Partials.Channel, Partials.Reaction],
});

bot.commands = new Collection();

// Load commands dynamically
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const commandsPath = path.join(__dirname, '..', 'commands');

if (!fs.existsSync(commandsPath)) {
  console.error('Commands folder not found:', commandsPath);
  process.exit(1);
}

const commandFiles = fs
  .readdirSync(commandsPath)
  .filter((f) => f.endsWith('.ts'));
for (const file of commandFiles) {
  const command = await import(path.join(commandsPath, file));
  bot.commands.set(command.data.name, command);
}

// Attach event handlers
bot.on(messageUpdateHandler.name, messageUpdateHandler.execute);
bot.on(interactionCreateHandler.name, interactionCreateHandler.execute);
