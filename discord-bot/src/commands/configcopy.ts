import { configManager } from '@/config/manager.ts';
import { ChannelConfig, isCompleteChannelConfig } from '@/types/domain.ts';
import {
  ChannelType,
  ChatInputCommandInteraction,
  SlashCommandBuilder,
} from 'discord.js';

export const data = new SlashCommandBuilder()
  .setName('configcopy')
  .setDescription(
    'Copy an existing channel config to create a new signup channel'
  )
  .addChannelOption((opt) =>
    opt
      .setName('source_channel')
      .setDescription('The existing channel to copy config from')
      .setRequired(true)
      .addChannelTypes(ChannelType.GuildText)
  )
  .addChannelOption((opt) =>
    opt
      .setName('new_channel')
      .setDescription('The new channel to create config for')
      .setRequired(true)
      .addChannelTypes(ChannelType.GuildText)
  );

export const execute = async (interaction: ChatInputCommandInteraction) => {
  const guildId = interaction.guildId!;
  const sourceChannel = interaction.options.getChannel('source_channel', true);
  const newChannel = interaction.options.getChannel('new_channel', true);

  const sourceConfig = configManager.getEffectiveConfig(
    guildId,
    sourceChannel.id
  );
  if (!isCompleteChannelConfig(sourceConfig)) {
    return interaction.reply({
      content: '❌ Source channel has no config.',
      ephemeral: true,
    });
  }

  const newConfig: ChannelConfig = {
    ...sourceConfig,
    mode: 'signup',
    inheritsFrom: sourceChannel.id,
    announcementChannelId: newChannel.id,
  };

  await configManager.setChannelConfig(guildId, newChannel.id, newConfig);

  return interaction.reply({
    content: `✅ Signup config created for <#${newChannel.id}> based on <#${sourceChannel.id}>.`,
    ephemeral: true,
  });
};
