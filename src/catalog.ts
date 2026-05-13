import type { AmmoKind } from "./types";

export interface CatalogItem {
  name: string;
  priceSilver?: number;
  priceNote?: string;
  damage?: string;
  note?: string;
  count?: number;
  ammoType?: AmmoKind;
  ammoKind?: AmmoKind;
}

export const CATALOG: CatalogItem[] = [
  { name: "Arrows", priceSilver: 10, count: 20, ammoKind: "arrow" },
  { name: "Backpack", priceSilver: 6, note: "Holds 7 normal-sized items" },
  { name: "Battle axe", priceSilver: 35, damage: "d8" },
  { name: "Bear trap", priceSilver: 20, note: "Presence DR14 to spot, d8 damage" },
  { name: "Blanket", priceSilver: 4 },
  { name: "Bolts", priceSilver: 10, count: 10, ammoKind: "bolt" },
  { name: "Bow", priceSilver: 25, damage: "d6", ammoType: "arrow" },
  { name: "Caltrops", priceSilver: 7, note: "d4 damage + infection on 1 in 6" },
  { name: "Chalk", priceSilver: 1 },
  { name: "Chewing tobacco", priceSilver: 1 },
  { name: "Club", priceSilver: 10, damage: "d6" },
  { name: "Crossbow", priceSilver: 40, damage: "d8", ammoType: "bolt" },
  { name: "Crowbar", priceSilver: 8 },
  { name: "Crucifix, silver", priceSilver: 60 },
  { name: "Crucifix, wood", priceSilver: 8 },
  { name: "Dried food", priceSilver: 1, note: "1 day" },
  { name: "Exquisite perfume", priceSilver: 25 },
  { name: "Femur", damage: "d4", note: "Worthless" },
  { name: "Firesteel", priceSilver: 4 },
  { name: "Flail", priceSilver: 35, damage: "d8" },
  { name: "Grappling hook", priceSilver: 12 },
  { name: "Hammer", priceSilver: 8 },
  { name: "Handaxe", priceSilver: 15, damage: "d6" },
  { name: "Heavy chain", priceSilver: 10, note: "15 feet" },
  { name: "Iron nails", priceSilver: 10, note: "10 nails" },
  { name: "Knife", priceSilver: 10, damage: "d4" },
  { name: "Ladder", priceSilver: 7 },
  { name: "Lantern oil", priceSilver: 5, note: "Presence + 6 hours" },
  { name: "Lard", priceSilver: 5, note: "May function as 5 meals" },
  { name: "Large iron hook", priceSilver: 9 },
  { name: "Lockpicks", priceSilver: 5 },
  { name: "Mace", priceSilver: 25, damage: "d6" },
  { name: "Magnesium strip", priceSilver: 4 },
  { name: "Manacles", priceSilver: 10 },
  { name: "Mattress", priceSilver: 3 },
  { name: "Meat cleaver", priceSilver: 15 },
  {
    name: "Medicine box",
    priceSilver: 15,
    note: "Stops bleeding/infection and +d6 HP. Presence + 4 uses",
  },
  { name: "Metal file", priceSilver: 10 },
  { name: "Mirror", priceSilver: 15 },
  { name: "Muzzle", priceSilver: 6 },
  { name: "Noose", priceSilver: 5 },
  { name: "Oil lamp", priceSilver: 10 },
  {
    name: "Poison, black",
    priceSilver: 20,
    note: "Toughness DR14 or d6 dmg + blind 1hr. 3 doses",
  },
  {
    name: "Poison, red",
    priceSilver: 20,
    note: "Toughness DR12 or d10 dmg. 3 doses",
  },
  {
    name: "Preserved corpse",
    priceSilver: 66,
    priceNote: "66+d6",
  },
  { name: "Rope", priceSilver: 4, note: "30 feet" },
  { name: "Sack", priceSilver: 3, note: "Holds 10 normal-sized items" },
  { name: "Salt", priceSilver: 4 },
  { name: "Scissors", priceSilver: 9 },
  { name: "Scroll", priceSilver: 50, note: "~50s to the right buyer" },
  { name: "Sharp needle", priceSilver: 3 },
  { name: "Shortbow", priceSilver: 13, damage: "d4", ammoType: "arrow" },
  { name: "Shortsword", priceSilver: 20, damage: "d4" },
  { name: "Sling", priceSilver: 8, damage: "d4" },
  { name: "Small wagon", priceSilver: 25 },
  { name: "Staff", priceSilver: 5, damage: "d4" },
  { name: "Sword", priceSilver: 30, damage: "d6" },
  { name: "Tent", priceSilver: 12 },
  {
    name: "Toolbox",
    priceSilver: 20,
    note: "10 nails, hammer, small saw, tongs",
  },
  { name: "Torch", priceSilver: 2 },
  { name: "Warhammer", priceSilver: 30, damage: "d6" },
  { name: "Waterskin", priceSilver: 4, note: "4 days of water" },
  { name: "Whip", priceSilver: 5, damage: "d2" },
  { name: "Zweihänder", priceSilver: 60, damage: "d10" },
];

export function searchCatalog(query: string): CatalogItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return CATALOG;
  const starts: CatalogItem[] = [];
  const contains: CatalogItem[] = [];
  for (const item of CATALOG) {
    const n = item.name.toLowerCase();
    if (n.startsWith(q)) starts.push(item);
    else if (n.includes(q)) contains.push(item);
  }
  return [...starts, ...contains];
}
