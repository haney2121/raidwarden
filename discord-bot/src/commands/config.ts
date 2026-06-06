import {
  ChannelType,
  ChatInputCommandInteraction,
  SlashCommandBuilder,
  TextChannel,
} from 'discord.js';
import { configManager } from '../config/manager.ts';
import { EmbedBuilder } from 'discord.js';
import { titleCase } from '../utils/formatters.ts';
import { configMap, namespaceMap } from '../const.ts';
import { ChannelConfig } from '@/types/domain.ts';

export const data = new SlashCommandBuilder()
  .setName('config')
  .setDescription('Set server or channel config')
  .addStringOption((opt) =>
    opt
      .setName('scope')
      .setDescription('Server-wide or this channel only')
      .setRequired(true)
      .addChoices(
        { name: 'Server-wide', value: configMap.server },
        { name: 'Channel-only', value: configMap.channel }
      )
  )
  .addStringOption((opt) =>
    opt.setName('realm').setDescription('WoW realm').setRequired(true)
  )
  .addStringOption((opt) =>
    opt
      .setName('namespace')
      .setDescription('Game version')
      .setRequired(true)
      .addChoices(
        Object.entries(namespaceMap).map(([key, value]) => ({
          name: value,
          value: key,
        }))
      )
  )
  .addChannelOption((opt) =>
    opt
      .setName('announcement_channel')
      .setDescription('Channel for announcements')
      .addChannelTypes(ChannelType.GuildText)
      .setRequired(false)
  )
  .addStringOption((opt) =>
    opt
      .setName('mode')
      .setDescription('Channel mode')
      .setRequired(false)
      .addChoices(
        { name: 'Normal', value: 'normal' },
        { name: 'Signup', value: 'signup' }
      )
  );

export const execute = async (interaction: ChatInputCommandInteraction) => {
  const guildId = interaction.guildId!;
  const scope = interaction.options.getString('scope', true);
  const realm = interaction.options.getString('realm', true).toLowerCase();
  const namespaceRaw = interaction.options.getString('namespace', true);
  const mode = (interaction.options.getString('mode') ?? 'normal') as
    | 'normal'
    | 'signup';

  const announcementChannel = interaction.options.getChannel(
    'announcement_channel'
  );
  const announcementChannelId =
    announcementChannel?.id || interaction.channelId;

  const config: ChannelConfig = {
    realm,
    namespace: namespaceRaw,
    announcementChannelId,
    mode,
  };

  if (scope === configMap.server) {
    await configManager.setGuildDefault(guildId, config);
  } else {
    await configManager.setChannelConfig(
      guildId,
      announcementChannelId,
      config
    );

    // If this is a normal channel, sync any signup channels that inherit from it
    if (mode === 'normal') {
      await configManager.syncSignupChannels(guildId, announcementChannelId);
    }
  }

  const namespaceDisplay =
    namespaceMap[namespaceRaw as keyof typeof namespaceMap] || namespaceRaw;
  const embed = new EmbedBuilder()
    .setTitle('Configuration Updated')
    .setColor('Green')
    .setDescription(
      `✅ Realm: **${titleCase(realm)}**\n` +
        `✅ Game Edition: **${namespaceDisplay}**\n` +
        `✅ Mode: **${mode}**\n` +
        `📍 Applied to: **${
          scope === configMap.server ? 'Server-wide' : 'This channel only'
        }**`
    );

  const channel = await interaction.guild!.channels.fetch(
    announcementChannelId
  );
  if (
    channel &&
    (channel.type === ChannelType.GuildText ||
      channel.type === ChannelType.GuildAnnouncement)
  ) {
    await (channel as TextChannel).send({ embeds: [embed] });
    await interaction.reply({
      content: `✅ Announcement sent to <#${announcementChannelId}>`,
      ephemeral: true,
    });
  } else {
    await interaction.reply({
      content: '❌ Invalid channel selected.',
      ephemeral: true,
    });
  }
};
