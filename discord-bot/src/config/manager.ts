// import { MODE_CAPABILITIES } from "@/const.ts";
import { ChannelConfig, ConfigData, GuildConfig } from "@/types/domain.ts";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// 🔹 Path to JSON file
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_FILE = path.join(__dirname, "data", "data.json");

// 🔹 ConfigManager class
export class ConfigManager {
  private config: ConfigData = {};

  constructor() {}

  async init() {
    if (fs.existsSync(DATA_FILE)) {
      const raw = await fs.promises.readFile(DATA_FILE, "utf-8");
      this.config = JSON.parse(raw);
    }
  }

  private async save() {
    await fs.promises.writeFile(
      DATA_FILE,
      JSON.stringify(this.config, null, 2),
    );
  }

  /** Get raw guild config */
  getGuildConfig(guildId: string): GuildConfig | null {
    return this.config[guildId] ?? null;
  }

  /** Get resolved config (merges default, inherited, channel) */
  getEffectiveConfig(
    guildId: string,
    channelId?: string,
  ): Partial<ChannelConfig> | null {
    const guild = this.config[guildId];
    if (!guild) return null;

    let base: Partial<ChannelConfig> = { ...guild.default };

    if (!channelId || !guild.channels?.[channelId]) {
      return Object.keys(base).length > 0 ? base : null;
    }

    const channel = guild.channels[channelId];

    if (channel.inheritsFrom) {
      const parent = guild.channels[channel.inheritsFrom];
      if (parent) base = { ...base, ...parent };
    }

    const resolved: Partial<ChannelConfig> = { ...base, ...channel };
    return Object.keys(resolved).length > 0 ? resolved : null;
  }

  getAllGuilds(): ConfigData {
    return this.config;
  }

  async setGuildDefault(guildId: string, config: ChannelConfig) {
    if (!this.config[guildId]) this.config[guildId] = {};
    this.config[guildId].default = config;
    await this.save();
  }

  async setChannelConfig(
    guildId: string,
    channelId: string,
    config: ChannelConfig,
  ) {
    if (!this.config[guildId]) this.config[guildId] = {};
    if (!this.config[guildId].channels) this.config[guildId].channels = {};
    this.config[guildId].channels[channelId] = config;
    await this.save();
  }

  async syncSignupChannels(guildId: string, sourceChannelId: string) {
    const guild = this.config[guildId];
    if (!guild?.channels) return;

    let updated = false;

    for (const [channelId, cfg] of Object.entries(guild.channels)) {
      if (cfg.inheritsFrom === sourceChannelId) {
        // Keep local overrides (announcementChannelId, mode) but merge all other fields from source
        const sourceConfig = guild.channels[sourceChannelId];
        guild.channels[channelId] = {
          ...sourceConfig,
          ...cfg, // local overrides win
          inheritsFrom: sourceChannelId,
          mode: "signup", // always enforce signup for copied channels
        };
        updated = true;
      }
    }

    if (updated) await this.save();
  }

  async clearChannelConfig(guildId: string, channelId: string) {
    if (this.config[guildId]?.channels?.[channelId]) {
      delete this.config[guildId].channels![channelId];
      await this.save();
    }
  }

  async deleteGuild(guildId: string) {
    delete this.config[guildId];
    await this.save();
  }
}

// 🔹 Export singleton instance
export const configManager = new ConfigManager();
