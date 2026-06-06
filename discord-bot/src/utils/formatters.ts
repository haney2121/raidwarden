import { configManager } from '../config/manager.ts';

export function titleCase(str: string) {
  return str
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

export function getEffectiveConfig(
  guildId: string,
  channelId?: string
): ReturnType<typeof configManager.getEffectiveConfig> {
  const guildConfig = configManager.getGuildConfig(guildId);
  if (!guildConfig) return null;

  if (channelId && guildConfig.channels?.[channelId]) {
    return guildConfig.channels[channelId];
  }

  return guildConfig.default ?? null;
}
