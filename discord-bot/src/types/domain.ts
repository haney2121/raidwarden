export type DiscordUser = {
  id: string;
  name: string;
};

export type ChannelMode = "normal" | "signup";

export interface ChannelConfig {
  id?: string;
  namespace: string;
  realm?: string;
  locale?: string;
  announcementChannelId?: string;
  mode?: ChannelMode;
  inheritsFrom?: string;
}

export interface GuildConfig {
  default?: ChannelConfig;
  channels?: Record<string, ChannelConfig>;
}

export type ConfigData = Record<string, GuildConfig>;

export function isCompleteChannelConfig(
  config: Partial<ChannelConfig> | null | undefined,
): config is ChannelConfig {
  return (
    config != null &&
    typeof config.namespace === "string" &&
    typeof config.realm === "string"
  );
}
