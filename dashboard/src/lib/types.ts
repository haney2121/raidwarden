// src/lib/types.ts

export type Maybe<T> = T | null;

export interface ChannelConfig {
  id?: string; // optional for FE form use
  realm: string;
  namespace: string;
  announcementChannelId?: string;
}

export interface GuildConfig {
  default: ChannelConfig;
  channels?: Record<string, ChannelConfig>; // per-channel overrides
}

export interface GuildConfigForm {
  realm: Maybe<string>;
  namespace: Maybe<string>;
  announcementChannelId: Maybe<string>;
}

export interface DiscordGuild {
  id: string;
  name: string;
  icon: string | null;
  banner: string | null;
  owner: boolean;
  permissions: number;
  permissions_new: string;
  features: string[];
}
