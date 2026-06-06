import "express-session";
import { DiscordGuild } from "./types/discord.ts";

declare module "express-session" {
  interface SessionData {
    user?: any
    guilds?: DiscordGuild[]; // replace `any[]` with your guild type if you want
  }
}
