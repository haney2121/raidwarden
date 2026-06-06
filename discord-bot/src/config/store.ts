import { ConfigData, GuildConfig } from '../types/domain.ts';

export interface ConfigStore {
  load(): Promise<void>;
  save(): Promise<void>;

  getAll(): ConfigData;
  getGuild(guildId: string): GuildConfig | null;

  setGuild(guildId: string, config: GuildConfig): Promise<void>;
  deleteGuild(guildId: string): Promise<void>;
}
