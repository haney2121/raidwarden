import {
  DisplayString,
  KeyedEntity,
  NamedEntity,
  TypeName,
} from '@/integrations/blizzard/types/index.ts';
import { SellPrice } from './Economy.ts';
import { Requirements } from './Requirements.ts';
import { SpellEffect } from './Spells.ts';
import { Stat } from './Stats.ts';

export interface Slot extends TypeName {}
export interface Armor {
  value: number;
  display: DisplayString;
}
export interface ItemSet {
  item_set: NamedEntity;
  items: SetItem[];
  effects: SetEffect[];
  display_string: string;
}

export interface SetItem {
  item: NamedEntity;
  is_equipped?: boolean;
}

export interface SetEffect {
  display_string: string;
  required_count: number;
  is_active?: boolean;
}

export interface Durability {
  value: number;
  display_string: string;
}

export type EquippedItem = {
  item: KeyedEntity;
  slot: Slot;
  quantity: number;
  quality: TypeName;
  name: NamedEntity;
  media: KeyedEntity;
  item_class: NamedEntity;
  item_subclass: NamedEntity;
  inventory_type: TypeName;
  binding: TypeName;
  unique_equipped?: NamedEntity;
  armor?: Armor;
  stats?: Stat[];
  spells?: SpellEffect[];
  sell_price?: SellPrice;
  requirements?: Requirements;
  set?: ItemSet;
  durability?: Durability;
  is_subclass_hidden?: boolean;
};
