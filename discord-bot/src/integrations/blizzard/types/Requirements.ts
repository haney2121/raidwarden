import { NamedEntity } from '@/integrations/blizzard/types/index.ts';

export type Requirements = {
  level?: { value: number; display_string: string };
  playable_classes?: {
    links: NamedEntity[];
    display_string: string;
  };
};
