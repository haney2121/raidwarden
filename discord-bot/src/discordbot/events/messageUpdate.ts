import {
  Events,
  Message,
  OmitPartialGroupDMChannel,
  PartialMessage,
} from "discord.js";
import { eventRaidGearCheckCommand } from "../features/raidGearCheck.ts";

export const messageUpdateHandler = {
  name: Events.MessageUpdate as unknown as keyof typeof Events,
  execute: async (
    _oldMessage: OmitPartialGroupDMChannel<Message<boolean> | PartialMessage>,
    newMessage: OmitPartialGroupDMChannel<Message<boolean>>,
  ) => {
    // makes sure bot is not talking to self
    if (newMessage.author.id === newMessage.client.user?.id) return;
    if (!newMessage.embeds.length) return;
    // raid Helper bot gearscore check
    await eventRaidGearCheckCommand(newMessage);
  },
};
