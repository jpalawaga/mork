import { useEffect, useRef, useState } from "react";
import { useStore, inventoryCapacity } from "../store";
import type { Character, StatKey } from "../types";
import Pool from "./Pool";
import Inventory from "./Inventory";
import Feats from "./Feats";
import Scrolls from "./Scrolls";
import SectionHead from "./SectionHead";

const STATS: { key: StatKey; label: string }[] = [
  { key: "str", label: "Strength" },
  { key: "agi", label: "Agility" },
  { key: "pre", label: "Presence" },
  { key: "tou", label: "Toughness" },
];

const ARMOUR_TIERS = [
  { tier: 0 as const, label: "None", sub: "—" },
  { tier: 1 as const, label: "Light", sub: "−d2" },
  { tier: 2 as const, label: "Medium", sub: "−d4" },
  { tier: 3 as const, label: "Heavy", sub: "−d6" },
];

export default function CharacterSheet({ character }: { character: Character }) {
  const clearSelection = useStore((s) => s.clearSelection);
  const setName = useStore((s) => s.setName);
  const setSilver = useStore((s) => s.setSilver);
  const setGold = useStore((s) => s.setGold);
  const setFood = useStore((s) => s.setFood);
  const setStat = useStore((s) => s.setStat);
  const setHp = useStore((s) => s.setHp);
  const setOmens = useStore((s) => s.setOmens);
  const setArmour = useStore((s) => s.setArmour);

  const capacity = inventoryCapacity(character);

  return (
    <div className="space-y-3">
      <header className="flex items-center gap-3 border-b border-hazard/40 pb-2">
        <button
          type="button"
          onClick={clearSelection}
          className="font-display text-xs uppercase text-bone/50 hover:text-hazard"
          aria-label="Back to character list"
        >
          ← Back
        </button>
        <input
          value={character.name}
          onChange={(e) => setName(e.target.value)}
          className="flex-1 bg-transparent text-center font-display text-xl uppercase text-hazard/90 focus:outline-none sm:text-2xl"
          placeholder="Unnamed Scvm"
        />
        <span className="w-12" aria-hidden />
      </header>

      <section className="grid grid-cols-3 gap-2">
        <CurrencyCell label="Silver" value={character.silver} onChange={setSilver} />
        <CurrencyCell label="Gold" value={character.gold} onChange={setGold} />
        <CurrencyCell label="Food" value={character.food} onChange={setFood} />
      </section>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2 lg:items-start">
        <section className="grid grid-cols-2 gap-2">
          {STATS.map(({ key, label }) => (
            <StatCell
              key={key}
              label={label}
              value={character.stats[key]}
              onChange={(v) => setStat(key, v)}
            />
          ))}
        </section>

        <section className="grid grid-cols-1 gap-2">
          <Pool label="HP" value={character.hp} onChange={setHp} accent="blood" />
          <Pool
            label="Omens"
            value={character.omens}
            onChange={setOmens}
            accent="rot"
            help={[
              "Deal maximum damage with an attack",
              "Reroll a dice roll (yours or someone else's)",
              "Lower damage dealt to you by d6",
              "Neutralize a Crit or Fumble",
              "Lower one test's DR by −4",
            ]}
          />
        </section>
      </div>

      <section className="panel space-y-2">
        <SectionHead title="Armour" />
        <div className="grid grid-cols-4 gap-2">
          {ARMOUR_TIERS.map((a) => {
            const selected = character.armour.tier === a.tier;
            return (
              <button
                key={a.tier}
                type="button"
                onClick={() =>
                  setArmour({
                    name: a.tier === 0 ? "" : character.armour.name,
                    tier: a.tier,
                  })
                }
                className={`flex min-h-[48px] flex-col items-center justify-center border-2 px-1 py-1 font-display uppercase transition-colors ${
                  selected
                    ? "border-hazard bg-hazard/15 text-hazard"
                    : "border-bone/25 text-bone/60 hover:border-bone/60 hover:text-bone"
                }`}
                aria-pressed={selected}
              >
                <span className="text-base leading-none">{a.label}</span>
                <span className="text-[0.6rem] leading-tight opacity-70">
                  {a.sub}
                </span>
              </button>
            );
          })}
        </div>
        {character.armour.tier > 0 && (
          <input
            className="input-field h-11"
            placeholder="e.g. Gambeson, Hauberk…"
            value={character.armour.name}
            onChange={(e) =>
              setArmour({ ...character.armour, name: e.target.value })
            }
          />
        )}
      </section>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        <Feats feats={character.feats} />
        <Scrolls scrolls={character.scrolls} />
      </div>

      <Inventory inventory={character.inventory} capacity={capacity} />
    </div>
  );
}

function CurrencyCell({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
}) {
  return (
    <div className="panel min-w-0 space-y-1">
      <div className="label">{label}</div>
      <div className="flex items-center gap-1">
        <button
          type="button"
          className="flex h-11 w-11 shrink-0 items-center justify-center border-2 border-bone/25 font-display text-lg text-bone/70 hover:border-bone hover:bg-bone hover:text-ink"
          onClick={() => onChange(Math.max(0, value - 1))}
          aria-label={`Decrease ${label}`}
        >
          −
        </button>
        <input
          type="number"
          inputMode="numeric"
          className="input-field h-11 min-w-0 flex-1 text-center font-display text-xl"
          value={value}
          min={0}
          onFocus={(e) => e.target.select()}
          onChange={(e) => onChange(Math.max(0, Number(e.target.value) || 0))}
        />
        <button
          type="button"
          className="flex h-11 w-11 shrink-0 items-center justify-center border-2 border-bone/25 font-display text-lg text-bone/70 hover:border-bone hover:bg-bone hover:text-ink"
          onClick={() => onChange(value + 1)}
          aria-label={`Increase ${label}`}
        >
          +
        </button>
      </div>
    </div>
  );
}

function StatCell({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
}) {
  const display = value >= 0 ? `+${value}` : `${value}`;
  const rollExpr =
    value === 0 ? "d20" : value > 0 ? `d20+${value}` : `d20${value}`;
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    },
    []
  );

  async function copyRoll() {
    try {
      await navigator.clipboard.writeText(`/roll ${rollExpr}`);
      setCopied(true);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 900);
    } catch {
      // clipboard unavailable
    }
  }

  return (
    <div className="panel min-w-0">
      <div className="label">{label}</div>
      <div className="mt-1 flex items-center gap-2">
        <button
          type="button"
          className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-bone/25 font-display text-bone/70 hover:border-bone hover:bg-bone hover:text-ink"
          onClick={() => onChange(value - 1)}
          aria-label={`Decrease ${label}`}
        >
          −
        </button>
        <button
          type="button"
          onClick={copyRoll}
          title={`Copy /roll ${rollExpr} to clipboard`}
          aria-label={`Copy ${label} check`}
          className={`flex-1 text-center font-display text-3xl leading-none transition-colors ${
            copied ? "text-bone" : "text-hazard/90 hover:text-hazard"
          }`}
        >
          {display}
        </button>
        <button
          type="button"
          className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-bone/25 font-display text-bone/70 hover:border-bone hover:bg-bone hover:text-ink"
          onClick={() => onChange(value + 1)}
          aria-label={`Increase ${label}`}
        >
          +
        </button>
      </div>
    </div>
  );
}
