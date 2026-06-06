import {
  NamedEntity,
  Href,
  SelfLinks,
  Slug,
} from "@/integrations/blizzard/types/index.ts";
import { EquippedItem } from "./Equipment.ts";
import { Specialization, SpecializationGroups } from "./Specialization.ts";

export type GenderType = "MALE" | "FEMALE";
export type FactionType = "ALLIANCE" | "HORDE";
export type Race = NamedEntity;
export type Class = NamedEntity;
export type Realm = NamedEntity & Slug;
export type Guild = Realm & Faction;

export type CharacterProfile = {
  _links: SelfLinks;
  id: number;
  name: string;
  gender: Gender;
  faction: Faction;
  race: Race;
  character_class: Class;
  realm: Realm;
  guild: Guild;
  level: number;
  experience: number;
  titles: Href;
  pvp_summary: Href;
  media: Href;
  last_login_timestamp: number;
  average_item_level: number;
  equipped_item_level: number;
  specializations: Href;
  statistics: Href;
  equipment: Href;
  appearance: Href;
};

export type CharacterMeta = {
  _links: SelfLinks;
  character: Pick<CharacterProfile, "name" | "id" | "realm"> & {
    key: Href;
  };
};

export type Gender = {
  type: GenderType;
  name: string;
};

export type Faction = {
  type: FactionType;
  name: string;
};

export type CharacterProfileMedia = CharacterMeta & {
  assets?: CharacterProfileMediaAssets[];
};

export type CharacterProfileMediaAssets = {
  key: string;
  value: string;
};

export type CharacterProfileEquipment = CharacterMeta & {
  equipped_items: EquippedItem[];
};

export type CharacterProfileSpecialization = CharacterMeta & {
  active_specialization: Specialization;
  specialization_groups: SpecializationGroups[];
};
