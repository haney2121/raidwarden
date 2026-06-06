import { Router } from 'express';
import { configManager } from '../../config/manager.ts';
import { isAdmin } from '../utils/discord.ts';
import { bot } from '@/discordbot/index.ts';

const router: Router = Router();

// API endpoint to return guilds to frontend
router.get('/', (req, res) => {
  if (!req.session.guilds)
    return res.status(401).json({ error: 'Not logged in' });
  const adminGuilds = req.session.guilds?.filter((guild) =>
    isAdmin(guild.permissions_new)
  );
  // Fetch bot guilds from discord.js
  const botGuilds = bot.guilds.cache.map((g) => ({
    id: g.id,
    name: g.name,
  }));

  // Filter: user must have MANAGE_GUILD and bot must be in the guild
  const manageableGuilds = req.session.guilds.filter((guild) => {
    const hasManageGuild = BigInt(guild.permissions) & BigInt(0x20);
    const botInGuild = botGuilds.some((bg) => bg.id === guild.id);
    return hasManageGuild && botInGuild;
  });
  res.json({ adminGuilds, botGuilds, manageableGuilds });
});

// Get channels for a guild
router.get('/:guildId/channels', (req, res) => {
  const { guildId } = req.params;
  const guild = bot.guilds.cache.get(guildId);

  if (!guild) {
    return res.status(404).json({ error: 'Guild not found' });
  }

  const channels = guild.channels.cache
    .filter((c) => c.isTextBased())
    .map((c) => ({ id: c.id, name: c.name }));

  res.json(channels);
});

export default router;
