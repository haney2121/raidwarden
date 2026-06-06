import {
  ChatInputCommandInteraction,
  SlashCommandBuilder,
  EmbedBuilder,
  MessageFlags,
  Colors,
} from "discord.js";

import { configManager } from "@/config/manager.ts";
import { getCharacterSummary } from "@/domain/character/character.service.ts";
import { isCompleteChannelConfig } from "@/types/domain.ts";
import { getRarityEmoji } from "@/integrations/blizzard/formatting.ts";
import { sendEmbedAnnouncement } from "@/discordbot/utils/sendMessage.ts";

export const data = new SlashCommandBuilder()
  .setName("character")
  .setDescription("Look up a Classic WoW character")
  .addStringOption((option) =>
    option.setName("name").setDescription("Character name").setRequired(true),
  );

export const execute = async (interaction: ChatInputCommandInteraction) => {
  const guildId = interaction.guildId!;
  const apiConfig = configManager.getEffectiveConfig(
    guildId,
    interaction.channelId,
  );

  console.log({ apiConfig });

  if (!isCompleteChannelConfig(apiConfig)) {
    await interaction.reply({
      content:
        "⚠️ Missing realm and edition. Run `/config realm <realm>` first.",
      flags: MessageFlags.Ephemeral,
    });
    return;
  }

  const name = interaction.options.getString("name", true).toLowerCase();
  await interaction.deferReply();

  try {
    const summary = await getCharacterSummary(name, apiConfig);
    if (!summary) throw new Error("Character not found");

    const { profile, equipment, specialization, portraitUrl } = summary;

    const embed = new EmbedBuilder()
      .setTitle(
        `${profile.name} - Level ${profile.level} ${profile.character_class.name}`,
      )
      .setDescription(
        `${profile.race.name} | ${profile.faction.name} | Realm: ${profile.realm.name}`,
      )
      .setColor(
        profile.faction.type === "ALLIANCE"
          ? Colors.Blue
          : profile.faction.type === "HORDE"
            ? Colors.Red
            : Colors.Grey,
      )
      .addFields(
        { name: "Guild", value: profile.guild?.name || "None", inline: true },
        {
          name: "Average iLvl",
          value: profile.average_item_level.toString(),
          inline: true,
        },
        {
          name: "Equipped iLvl",
          value: profile.equipped_item_level.toString(),
          inline: true,
        },
        {
          name: "Specialization",
          value: specialization?.spec ?? "Not available",
          inline: true,
        },
      );

    // `EmbedBuilder.setThumbnail` validates URLs; avoid passing `''` or invalid values.
    if (typeof portraitUrl === "string" && portraitUrl.trim().length > 0) {
      embed.setThumbnail(portraitUrl.trim());
    }

    equipment?.equipped_items?.forEach((item) => {
      embed.addFields({
        name: `${getRarityEmoji(item.quality)} ${item.slot.name}`,
        value: `${item.name}`,
        inline: true,
      });
    });

    await sendEmbedAnnouncement(interaction.client, apiConfig, embed);
    await interaction.deleteReply();
  } catch (err) {
    console.error(err);
    await interaction.editReply(
      "Could not fetch character data. Make sure the name and realm are correct.",
    );
  }
};
