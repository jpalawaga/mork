export type StatKey = "str" | "agi" | "pre" | "tou";

export interface Stats {
  str: number;
  agi: number;
  pre: number;
  tou: number;
}

export interface Pool {
  current: number;
  max: number;
}

export type AmmoKind = "arrow" | "bolt";

export interface InventoryItem {
  id: string;
  name: string;
  damage?: string;
  damageMod?: number;
  note?: string;
  count?: number;
  ammoType?: AmmoKind;
  ammoKind?: AmmoKind;
}

export interface Feat {
  id: string;
  name: string;
  desc: string;
  flavor?: string;
}

export interface Scroll {
  id: string;
  name: string;
  kind: "unclean" | "sacred";
  desc: string;
}

export interface Armour {
  name: string;
  tier: 0 | 1 | 2 | 3;
}

export interface Character {
  id: string;
  name: string;
  silver: number;
  gold: number;
  food: number;
  stats: Stats;
  hp: Pool;
  omens: Pool;
  armour: Armour;
  feats: Feat[];
  scrolls: Scroll[];
  inventory: (InventoryItem | null)[];
  createdAt: number;
}
