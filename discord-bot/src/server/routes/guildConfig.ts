import { Router } from 'express';
import { configManager } from '@/config/manager.ts';
import { ChannelConfig } from '@/types/domain.ts';

const router: Router = Router();

/**
 * GET /api/guildConfig/:guildId/config
 * Returns guild config (default + channel overrides)
 */
router.get('/:guildId/config', async (req, res) => {
  const { guildId } = req.params;
  const guildConfig = configManager.getGuildConfig(guildId);

  if (!guildConfig) {
    return res.json({
      id: guildId,
      default: null,
      channels: {},
    });
  }

  res.json(guildConfig);
});

/**
 * POST /api/guildConfig/:guildId/config
 * Update guild default or channel-specific config
 * Body: { scope: "server" | "channel", realm, namespace, announcementChannelId?, channelId? }
 */
router.post('/:guildId/config', async (req, res) => {
  const { guildId } = req.params;
  const { scope, realm, namespace, announcementChannelId, channelId } =
    req.body;

  if (!realm || !namespace) {
    return res.status(400).json({ error: 'realm and namespace are required' });
  }

  const newConfig: ChannelConfig = { realm, namespace, announcementChannelId };

  try {
    if (scope === 'server') {
      await configManager.setGuildDefault(guildId, newConfig);
    } else if (scope === 'channel') {
      if (!channelId)
        return res
          .status(400)
          .json({ error: 'channelId required for channel scope' });
      await configManager.setChannelConfig(guildId, channelId, newConfig);
    } else {
      return res.status(400).json({ error: 'Invalid scope' });
    }

    const updatedConfig = configManager.getGuildConfig(guildId);
    res.json(updatedConfig);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update config' });
  }
});

/**
 * DELETE /api/guildConfig/:guildId/channel/:channelId
 * Clear channel-specific config
 */
router.delete('/:guildId/channel/:channelId', async (req, res) => {
  const { guildId, channelId } = req.params;

  try {
    await configManager.clearChannelConfig(guildId, channelId);
    const updatedConfig = configManager.getGuildConfig(guildId);
    res.json(updatedConfig);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to clear channel config' });
  }
});

export default router;
