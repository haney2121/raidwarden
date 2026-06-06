import { BASE_URL, blizzardFetch, getBlizzardToken, LOCALE } from "./client.ts";
import { ChannelConfig } from "@/types/domain.ts";
import {
  CharacterProfile,
  CharacterProfileMedia,
  CharacterProfileEquipment,
  CharacterProfileSpecialization,
} from "@/integrations/blizzard/types/CharacterProfile.ts";
import { CharacterProfileStatistics } from "@/integrations/blizzard/types/Stats.ts";

export async function getCharacterProfile(
  apiConfig: ChannelConfig,
  name: string,
) {
  const token = await getBlizzardToken();
  const url = `${BASE_URL}/profile/wow/character/${
    apiConfig.realm
  }/${name.toLowerCase()}?namespace=${apiConfig.namespace}&locale=${LOCALE}`;
  return blizzardFetch<CharacterProfile>(url, token);
}

export async function getCharacterMedia(
  apiConfig: ChannelConfig,
  name: string,
) {
  const token = await getBlizzardToken();
  const url = `${BASE_URL}/profile/wow/character/${
    apiConfig.realm
  }/${name.toLowerCase()}/character-media?namespace=${
    apiConfig.namespace
  }&locale=${LOCALE}`;

  console.log({ url });
  return blizzardFetch<CharacterProfileMedia>(url, token);
}

export async function getCharacterEquipment(equipmentHref: string) {
  const token = await getBlizzardToken();

  return blizzardFetch<CharacterProfileEquipment>(equipmentHref, token);
}

export async function getCharacterSpecData(specializationsHref: string) {
  const token = await getBlizzardToken();

  return blizzardFetch<CharacterProfileSpecialization>(
    specializationsHref,
    token,
  );
}

export async function getCharacterProfileStatistics(statisticsHref: string) {
  const token = await getBlizzardToken();

  return blizzardFetch<CharacterProfileStatistics>(statisticsHref, token);
}
