export type Currency = {
  gold: string;
  silver: string;
  copper: string;
};

export interface SellPrice {
  value: number;
  display_strings: Currency & {
    header: string;
  };
}
