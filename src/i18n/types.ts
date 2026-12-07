import type { LidId, PrepPart } from "../data";

export type Lang = "zh" | "ja" | "en";

export interface LidTranslation {
  n: string;
  loc: string;
}

export interface PlaceTranslation {
  name?: string;
  location?: string;
  address?: string;
  description?: string;
  ticketLabel?: string;
  badgeLabel?: string;
}

export interface StopTranslation {
  title?: string;
  m?: string;
  attraction?: string;
  linkLabels?: string[];
  place?: PlaceTranslation;
}

export interface DayTranslation {
  t: string;
  bike: string;
  night: string | null;
  h: string;
  sub: string;
  transit?: string[];
  tip?: string;
  field?: string;
  stops: StopTranslation[];
}

export interface MascotShopTranslation {
  area: string;
  note?: string;
}

export interface DataTranslationBundle {
  lids: Record<LidId, LidTranslation>;
  pokemonCenter: {
    name: string;
    address: string;
    location: string;
    description: string;
    badgeLabel: string;
  };
  slowpokePost: PlaceTranslation;
  savedAttractions: PlaceTranslation[];
  days: DayTranslation[];
  prepItems: PrepPart[][];
  mascotShops: MascotShopTranslation[];
  transport: string[];
}
