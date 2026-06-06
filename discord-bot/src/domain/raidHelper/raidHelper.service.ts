import { getEventSignups } from '@/integrations/raidHelper/service.ts';
import { ChannelConfig } from '@/types/domain.ts';
import { getCharacterProfile } from '@/integrations/blizzard/service.ts';

export async function getUndergearedPlayers(
  eventId: string,
  apiConfig: ChannelConfig,
  minIlvl: number // dynamically provided by the Raid Helper event
) {
  const names = await getEventSignups(eventId);
  if (!names?.length) return [];

  const profiles = await Promise.all(
    names.map((name) => getCharacterProfile(apiConfig, name))
  );

  return profiles.filter((p) => !!p && p.average_item_level < minIlvl);
}
