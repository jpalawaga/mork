import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  Character,
  Stats,
  Pool,
  Armour,
  InventoryItem,
  Feat,
  Scroll,
} from "./types";

const FIXED_SLOTS = 8;

function uid(): string {
  return Math.random().toString(36).slice(2, 10);
}

function blankCharacter(name = "Unnamed Scvm"): Character {
  return {
    id: uid(),
    name,
    silver: 0,
    gold: 0,
    food: 0,
    stats: { str: 0, agi: 0, pre: 0, tou: 0 },
    hp: { current: 8, max: 8 },
    omens: { current: 1, max: 1 },
    armour: { name: "None", tier: 0 },
    feats: [],
    scrolls: [],
    inventory: Array(FIXED_SLOTS).fill(null),
    createdAt: Date.now(),
  };
}

interface AppState {
  characters: Character[];
  activeId: string | null;

  newCharacter: (name?: string) => void;
  deleteCharacter: (id: string) => void;
  selectCharacter: (id: string) => void;
  clearSelection: () => void;

  patch: (fn: (c: Character) => void) => void;
  setName: (name: string) => void;
  setSilver: (n: number) => void;
  setGold: (n: number) => void;
  setFood: (n: number) => void;
  setStat: (key: keyof Stats, value: number) => void;
  setHp: (pool: Pool) => void;
  setOmens: (pool: Pool) => void;
  setArmour: (armour: Armour) => void;

  addFeat: () => void;
  updateFeat: (id: string, patch: Partial<Feat>) => void;
  removeFeat: (id: string) => void;

  addScroll: (kind: Scroll["kind"]) => void;
  updateScroll: (id: string, patch: Partial<Scroll>) => void;
  removeScroll: (id: string) => void;

  setSlot: (index: number, item: InventoryItem | null) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      characters: [],
      activeId: null,

      newCharacter: (name) => {
        const c = blankCharacter(name);
        set((s) => ({ characters: [...s.characters, c], activeId: c.id }));
      },
      deleteCharacter: (id) => {
        set((s) => {
          const characters = s.characters.filter((c) => c.id !== id);
          const activeId = s.activeId === id ? null : s.activeId;
          return { characters, activeId };
        });
      },
      selectCharacter: (id) => set({ activeId: id }),
      clearSelection: () => set({ activeId: null }),

      patch: (fn) => {
        const { activeId, characters } = get();
        if (!activeId) return;
        set({
          characters: characters.map((c) => {
            if (c.id !== activeId) return c;
            const copy = structuredClone(c);
            fn(copy);
            return copy;
          }),
        });
      },

      setName: (name) => get().patch((c) => void (c.name = name)),
      setSilver: (n) => get().patch((c) => void (c.silver = n)),
      setGold: (n) => get().patch((c) => void (c.gold = n)),
      setFood: (n) => get().patch((c) => void (c.food = n)),
      setStat: (key, value) =>
        get().patch((c) => void (c.stats[key] = value)),
      setHp: (pool) => get().patch((c) => void (c.hp = pool)),
      setOmens: (pool) => get().patch((c) => void (c.omens = pool)),
      setArmour: (armour) => get().patch((c) => void (c.armour = armour)),

      addFeat: () =>
        get().patch((c) => {
          c.feats.push({ id: uid(), name: "", desc: "" });
        }),
      updateFeat: (id, patch) =>
        get().patch((c) => {
          const f = c.feats.find((x) => x.id === id);
          if (f) Object.assign(f, patch);
        }),
      removeFeat: (id) =>
        get().patch((c) => {
          c.feats = c.feats.filter((f) => f.id !== id);
        }),

      addScroll: (kind) =>
        get().patch((c) => {
          c.scrolls.push({ id: uid(), name: "", kind, desc: "" });
        }),
      updateScroll: (id, patch) =>
        get().patch((c) => {
          const s = c.scrolls.find((x) => x.id === id);
          if (s) Object.assign(s, patch);
        }),
      removeScroll: (id) =>
        get().patch((c) => {
          c.scrolls = c.scrolls.filter((s) => s.id !== id);
        }),

      setSlot: (index, item) =>
        get().patch((c) => {
          c.inventory[index] = item;
        }),
    }),
    {
      name: "morkborg-sheet-v1",
    }
  )
);

export function inventoryCapacity(c: Character): number {
  return FIXED_SLOTS + Math.max(0, c.stats.str);
}

export function activeCharacter(s: AppState): Character | null {
  return s.characters.find((c) => c.id === s.activeId) ?? null;
}

export { FIXED_SLOTS };
