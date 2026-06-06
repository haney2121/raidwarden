import {
  CharacterProfile,
  CharacterProfileEquipment,
} from "@/integrations/blizzard/types/CharacterProfile.ts";
import { Maybe } from "@/integrations/blizzard/types/index.ts";

export type CharacterSummary = {
  profile: CharacterProfile;
  equipment: Maybe<CharacterProfileEquipment>;
  specialization: Maybe<CharacterSpecializationSummary>;
  portraitUrl?: string | undefined;
};

export type CharacterSpecializationSummary = {
  spec?: Maybe<string> | undefined;
  talents?: Maybe<string>;
};
