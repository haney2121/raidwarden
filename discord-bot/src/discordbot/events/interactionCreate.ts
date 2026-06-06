import {
  CacheType,
  ChatInputCommandInteraction,
  Events,
  Interaction,
} from 'discord.js';
import { bot } from '@/discordbot/index.ts';

export const interactionCreateHandler = {
  name: Events.InteractionCreate as unknown as keyof typeof Events,
  execute: async (interaction: Interaction<CacheType>) => {
    if (!interaction.isChatInputCommand()) return;

    const command = bot.commands.get(interaction.commandName);
    if (!command) return;

    try {
      await command.execute(interaction as ChatInputCommandInteraction);
    } catch (error) {
      console.error(error);
      await interaction.reply({
        content: 'There was an error executing that command!',
        ephemeral: true,
      });
    }
  },
};
