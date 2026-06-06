import {
  Events,
  Message,
  OmitPartialGroupDMChannel,
  PartialMessage,
} from 'discord.js';
import { getUndergearedPlayers } from '@/domain/raidHelper/raidHelper.service.ts';
import { configManager } from '@/config/manager.ts';
import { RAID_HELPER_BOT_ID } from '@/const.ts';
import { isCompleteChannelConfig } from '@/types/domain.ts';

export const messageUpdateHandler = {
  name: Events.MessageUpdate as unknown as keyof typeof Events,
  execute: async (
    _oldMessage: OmitPartialGroupDMChannel<Message<boolean> | PartialMessage>,
    newMessage: OmitPartialGroupDMChannel<Message<boolean>>
  ) => {
    if (newMessage.author.id === newMessage.client.user?.id) return;
    if (!newMessage.embeds.length) return;
    if (newMessage.author.id !== RAID_HELPER_BOT_ID) return;

    const channelId = newMessage.channelId;
    const apiConfig = configManager.getEffectiveConfig(
      newMessage.guildId!,
      channelId
    );
    if (!isCompleteChannelConfig(apiConfig)) return;

    const embed = newMessage.embeds[0];
    const webViewField = embed?.fields.find((f) =>
      f.value.includes('raid-helper.dev/event/')
    );
    const match = webViewField?.value.match(/raid-helper\.dev\/event\/(\d+)/);
    const eventId = match?.[1];
    if (!eventId) return;

    // Pull min iLvl from raid event if available
    const minIlvl = 80; // or fetch from raid event data
    const undergearedPlayers = await getUndergearedPlayers(
      eventId,
      apiConfig,
      minIlvl
    );

    if (!undergearedPlayers.length) {
      await newMessage.reply(`✅ All players meet the iLvl requirement.`);
      return;
    }

    const replyMessage = undergearedPlayers
      .map((p) => `${p?.name} — iLvl **${p?.average_item_level}**`)
      .join('\n');

    await newMessage.reply({
      content: `⚠️ Undergeared players detected:\n${replyMessage}`,
    });
  },
};
