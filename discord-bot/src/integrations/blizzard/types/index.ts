export type Maybe<T> = T | null;

export type SelfLinks = {
  _links: {
    self: Href;
  };
};

export type Href = { href: string };
export type KeyedEntity = {
  key: Href;
  id: number;
};
export type NamedEntity = KeyedEntity & { name: string };
export type TypeName<T = string> = {
  type: T;
  name: string;
};
export type Slug = { slug: string };
export type DisplayString = { display_string: string; color: RGBA };
export interface RGBA {
  r: number;
  g: number;
  b: number;
  a: number;
}
