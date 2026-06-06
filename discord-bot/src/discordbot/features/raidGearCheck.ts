import { RAID_HELPER_BOT_ID } from "@/const.ts";
import { Message, OmitPartialGroupDMChannel } from "discord.js";
import { getUndergearedPlayers } from "@/domain/raidHelper/raidHelper.service.ts";
import { configManager } from "@/config/manager.ts";
import { isCompleteChannelConfig } from "@/types/domain.ts";

export const eventRaidGearCheckCommand = async (
  newMessage: OmitPartialGroupDMChannel<Message<boolean>>,
) => {
  if (newMessage.author.id !== RAID_HELPER_BOT_ID) return;

  const channelId = newMessage.channelId;
  const apiConfig = configManager.getEffectiveConfig(
    newMessage.guildId!,
    channelId,
  );
  if (!isCompleteChannelConfig(apiConfig)) return;

  const embed = newMessage.embeds[0];
  const isRaidHelperEventField = (value: string) =>
    value.includes("raid-helper") && value.includes("event");
  const raidHelperEventId = /raid-helper[^)\s]*\/event\/(\d+)/;
  const webViewField = embed?.fields.find((f) =>
    isRaidHelperEventField(f.value),
  );
  const match = webViewField?.value.match(raidHelperEventId);
  const eventId = match?.[1];

  if (!eventId) return;
  // Pull min iLvl from raid event if available
  const minIlvl = 80; // or fetch from raid event data
  const { invalidPlayers, undergearedPlayers } = await getUndergearedPlayers(
    eventId,
    apiConfig,
    minIlvl,
  );

  if (!invalidPlayers.length && !undergearedPlayers.length) {
    await newMessage.reply(`✅ All players meet the iLvl requirement.`);
    return;
  }

  const replyParts: string[] = [];

  if (invalidPlayers.length) {
    replyParts.push(
      `❌ Players not found on **${apiConfig.realm}**:\n${invalidPlayers.join("\n")}`,
    );
  }

  if (undergearedPlayers.length) {
    const undergearedMessage = undergearedPlayers
      .map((p) => `${p.name} — iLvl **${p.average_item_level}**`)
      .join("\n");
    replyParts.push(`⚠️ Undergeared players detected:\n${undergearedMessage}`);
  }

  await newMessage.reply({ content: replyParts.join("\n\n") });
};
