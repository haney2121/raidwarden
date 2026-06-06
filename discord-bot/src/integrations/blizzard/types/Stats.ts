import {
  DisplayString,
  TypeName,
} from '@/integrations/blizzard/types/index.ts';
import { CharacterMeta } from './CharacterProfile.ts';

export type Stat = {
  type: TypeName<string>;
  value: number;
  display: DisplayString;
};

export type PowerType = {
  key: string;
  name: string;
  id: number;
};

export type BaseEffectiveness = {
  base: number;
  effective: number;
};

export type StatRating = {
  rating_bonus: number;
  value: number;
  rating_normalized: number;
};

export type CharacterProfileStatistics = CharacterMeta & {
  health: number;
  power: number;
  power_type: PowerType;
  strength: BaseEffectiveness;
  agility: BaseEffectiveness;
  intellect: BaseEffectiveness;
  stamina: BaseEffectiveness;
  melee_crit: StatRating;
  attack_power: number;
  main_hand_damage_min: number;
  main_hand_damage_max: number;
  main_hand_speed: number;
  main_hand_dps: number;
  off_hand_damage_min: number;
  off_hand_damage_max: number;
  off_hand_speed: number;
  off_hand_dps: number;
  spell_power: number;
  spell_penetration: number;
  spell_crit: { rating_bonus: 0; value: 0; rating_normalized: 0 };
  mana_regen: number;
  mana_regen_combat: number;
  armor: BaseEffectiveness;
  dodge: StatRating;
  parry: StatRating;
  block: StatRating;
  ranged_crit: StatRating;
  spirit: BaseEffectiveness;
  defense: BaseEffectiveness;
  fire_resistance: BaseEffectiveness;
  holy_resistance: BaseEffectiveness;
  shadow_resistance: BaseEffectiveness;
  nature_resistance: BaseEffectiveness;
  arcane_resistance: BaseEffectiveness;
};
