import { ChannelConfig } from "@/types/domain.ts";
import { Client, EmbedBuilder, GuildTextBasedChannel } from "discord.js";

export async function sendEmbedAnnouncement(
  client: Client,
  config: Partial<ChannelConfig>,
  embed: EmbedBuilder,
) {
  const channel = await client.channels.fetch(
    config.announcementChannelId as string,
  );

  if (!channel || !channel.isTextBased()) return;

  if (!channel || channel.isDMBased()) return;

  const textChannel = channel as GuildTextBasedChannel;

  console.log({ textChannel });

  await textChannel.send({ embeds: [embed] });
  return true;
}
