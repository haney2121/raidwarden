import { Maybe } from "@/integrations/blizzard/types/index.ts";

export interface SpecializationGroups {
  is_active: boolean;
  specializations: Specialization[];
}
export interface Specialization {
  talents: Talents[];
  specialization_name: string;
  spent_points: number;
}

export type ModernSpecialization = Omit<
  Specialization,
  "specialization_name"
> & { name: string };

export interface Talents {
  talent: { id: number };
  spell_tooltip: SpellTooltip;
  talent_rank: number;
}

export interface SpellTooltip {
  spell: Spell;
  description: string;
  cast_time: string;
  power_cost: Maybe<string>;
  cooldown?: string;
}

export interface Spell {
  name: string;
  id: number;
}

export type ClassicSpecResult = {
  spec: string | null;
  talents: string | null;
  available: boolean;
};

export type NameSpaceSpecialization = ModernSpecialization | Specialization;
