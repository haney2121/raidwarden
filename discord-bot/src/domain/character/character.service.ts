import { ChannelConfig } from "@/types/domain.ts";
import * as blizzard from "@/integrations/blizzard/service.ts";
import { NameSpaceSpecialization } from "@/integrations/blizzard/types/Specialization.ts";
import {
  CharacterSpecializationSummary,
  CharacterSummary,
} from "./character.types.ts";
import { Maybe } from "@/integrations/blizzard/types/index.ts";
import { NAMESPACES } from "@/const.ts";

export async function getCharacterSummary(
  name: string,
  apiConfig: ChannelConfig,
): Promise<Maybe<CharacterSummary>> {
  const profile = await blizzard.getCharacterProfile(apiConfig, name);
  if (!profile) return null;

  const media = await blizzard.getCharacterMedia(apiConfig, name);
  const equipment = profile.equipment
    ? await blizzard.getCharacterEquipment(profile.equipment.href)
    : null;

  const specialization = profile.specializations
    ? await getCharacterSpec(apiConfig.namespace, profile.specializations.href)
    : null;

  const portraitUrl = media?.assets?.find((a) => a.key === "avatar")?.value;

  return {
    profile,
    equipment,
    specialization,
    portraitUrl,
  };
}

// need to refigure out for all 3 specs since some are missing
export async function getCharacterSpec(
  namespace: string,
  specializationsHref: string,
): Promise<CharacterSpecializationSummary> {
  const data = await blizzard.getCharacterSpecData(specializationsHref);
  if (!data) {
    return {
      spec: null,
      talents: null,
    };
  }

  if (
    namespace === NAMESPACES.profile.anniversary ||
    namespace === NAMESPACES.profile.era
  ) {
    const activeGroup = data.specialization_groups.find((g) => g.is_active);
    if (!activeGroup) {
      return {
        spec: null,
        talents: null,
      };
    }

    if (!activeGroup) {
      return {
        spec: null,
        talents: null,
      };
    }

    return getClassicSpecSummary(activeGroup.specializations);
  }

  return getMopSpecSummary(data.active_specialization);
}

function getSpecName(specialization: NameSpaceSpecialization): string {
  return "name" in specialization
    ? specialization.name
    : specialization.specialization_name;
}

export function getMopSpecSummary(
  specializations: NameSpaceSpecialization,
): CharacterSpecializationSummary {
  return {
    spec: getSpecName(specializations),
    talents: null,
  };
}

export function getClassicSpecSummary(
  specialization: NameSpaceSpecialization[],
): CharacterSpecializationSummary {
  const sorted = [...specialization].sort(
    (a, b) => b.spent_points - a.spent_points,
  );

  const mainSpec = sorted[0];
  const talents = specialization.map((s) => s.spent_points).join("/");

  return {
    spec: mainSpec ? getSpecName(mainSpec) : null,
    talents,
  };
}
