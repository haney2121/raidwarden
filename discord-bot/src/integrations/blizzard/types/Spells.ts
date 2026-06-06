import { NamedEntity } from '@/integrations/blizzard/types/index.ts';

export type SpellEffect = {
  spell: NamedEntity;
  description: string;
};
