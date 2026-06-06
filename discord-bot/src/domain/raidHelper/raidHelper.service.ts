import { getEventSignups } from "@/integrations/raidHelper/service.ts";
import { ChannelConfig } from "@/types/domain.ts";
import { getCharacterProfile } from "@/integrations/blizzard/service.ts";
import { CharacterProfile } from "@/integrations/blizzard/types/CharacterProfile.ts";

export async function getUndergearedPlayers(
  eventId: string,
  apiConfig: ChannelConfig,
  minIlvl: number, // dynamically provided by the Raid Helper event
) {
  const names = await getEventSignups(eventId);
  if (!names?.length) {
    return { invalidPlayers: [], undergearedPlayers: [] };
  }

  const profiles = await Promise.all(
    names.map((name) => getCharacterProfile(apiConfig, name)),
  );

  const invalidPlayers = names.filter((name, i) => {
    const profile = profiles[i];
    return !!name && (!profile || !profile.name);
  });
  const undergearedPlayers = profiles.filter(
    (p): p is CharacterProfile => !!p && p.average_item_level < minIlvl,
  );

  return { invalidPlayers, undergearedPlayers };
}
