import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { ConfigStore } from './store.ts';
import { ConfigData, GuildConfig } from '../types/domain.ts';

export class JsonConfigStore implements ConfigStore {
  private filePath: string;
  private data: ConfigData = {};

  constructor(fileName = 'data.json') {
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filename);
    this.filePath = path.join(__dirname, 'data', fileName);
  }

  async load(): Promise<void> {
    if (!fs.existsSync(this.filePath)) {
      this.data = {};
      await this.save();
      return;
    }

    const raw = await fs.promises.readFile(this.filePath, 'utf-8');
    this.data = JSON.parse(raw);
  }

  async save(): Promise<void> {
    await fs.promises.writeFile(
      this.filePath,
      JSON.stringify(this.data, null, 2)
    );
  }

  getAll(): ConfigData {
    return this.data;
  }

  getGuild(guildId: string): GuildConfig | null {
    return this.data[guildId] ?? null;
  }

  async setGuild(): Promise<void> {
    await this.save();
  }

  async deleteGuild(guildId: string): Promise<void> {
    delete this.data[guildId];
    await this.save();
  }
}
