import { useEffect, useMemo, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import type { AmmoKind, InventoryItem } from "../types";
import { searchCatalog, type CatalogItem } from "../catalog";

interface Props {
  index: number;
  item: InventoryItem | null;
  onSet: (item: InventoryItem) => void;
  onClear: () => void;
  ammoRemaining: (kind: AmmoKind) => number;
  onFire: (kind: AmmoKind) => void;
}

function uid(): string {
  return Math.random().toString(36).slice(2, 10);
}

const DICE = ["d2", "d4", "d6", "d8", "d10", "d12"];

function formatDamage(damage: string, mod?: number): string {
  if (!mod) return damage;
  return mod > 0 ? `${damage}+${mod}` : `${damage}${mod}`;
}

function formatMod(mod: number): string {
  if (mod === 0) return "±0";
  return mod > 0 ? `+${mod}` : `${mod}`;
}

function stepDie(damage: string, dir: 1 | -1): string {
  const i = DICE.indexOf(damage);
  if (i < 0) return damage;
  return DICE[Math.min(DICE.length - 1, Math.max(0, i + dir))];
}

function canStepDie(damage: string, dir: 1 | -1): boolean {
  const i = DICE.indexOf(damage);
  if (i < 0) return false;
  if (dir === -1) return i > 0;
  return i < DICE.length - 1;
}

export default function InventoryRow({
  index,
  item,
  onSet,
  onClear,
  ammoRemaining,
  onFire,
}: Props) {
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [modHover, setModHover] = useState(false);
  const [modPinned, setModPinned] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const containerRef = useRef<HTMLLIElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const copyTimerRef = useRef<number | null>(null);

  const value = item?.name ?? "";
  const matches = useMemo(() => searchCatalog(value), [value]);

  const modOpen = modHover || modPinned;
  const showCatalog = catalogOpen && !modOpen;

  useEffect(() => {
    setActiveIdx(0);
  }, [value, catalogOpen]);

  useEffect(() => {
    if (!catalogOpen && !modOpen) return;
    const handler = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) {
        setCatalogOpen(false);
        setModPinned(false);
        setModHover(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [catalogOpen, modOpen]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  function setName(name: string) {
    if (!name) {
      if (item) onClear();
      return;
    }
    if (item) {
      onSet({ ...item, name });
    } else {
      onSet({ id: uid(), name });
    }
  }

  function pick(c: CatalogItem) {
    onSet({
      id: item?.id ?? uid(),
      name: c.name,
      damage: c.damage,
      note: c.note,
      count: c.count,
      ammoType: c.ammoType,
      ammoKind: c.ammoKind,
    });
    setCatalogOpen(false);
    inputRef.current?.blur();
  }

  function setMod(mod: number) {
    if (!item || !item.damage) return;
    onSet({ ...item, damageMod: mod === 0 ? undefined : mod });
  }

  function setDamage(damage: string) {
    if (!item) return;
    onSet({ ...item, damage });
  }

  async function copyRoll() {
    if (!item?.damage) return;
    const text = `/roll ${formatDamage(item.damage, item.damageMod)}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 900);
    } catch {
      // clipboard unavailable; nothing to do
    }
  }

  function onBadgeClick() {
    void copyRoll();
    setModPinned(true);
  }

  function onCatalogKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (!showCatalog) {
      if (e.key === "ArrowDown") {
        setCatalogOpen(true);
        e.preventDefault();
      }
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => Math.min(matches.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter") {
      if (matches[activeIdx]) {
        e.preventDefault();
        pick(matches[activeIdx]);
      }
    } else if (e.key === "Escape") {
      e.preventDefault();
      setCatalogOpen(false);
    } else if (e.key === "Tab") {
      setCatalogOpen(false);
    }
  }

  useEffect(() => {
    function onEsc(e: globalThis.KeyboardEvent) {
      if (e.key === "Escape" && modPinned) {
        setModPinned(false);
        setModHover(false);
      }
    }
    if (modPinned) {
      window.addEventListener("keydown", onEsc);
      return () => window.removeEventListener("keydown", onEsc);
    }
  }, [modPinned]);

  const mod = item?.damageMod ?? 0;

  return (
    <li
      ref={containerRef}
      className="relative border border-bone/15 bg-ash even:bg-grave"
    >
      <div className="flex min-h-[44px] items-center gap-2 px-2">
        <span
          className={`w-7 shrink-0 font-display text-sm ${
            item ? "text-hazard/90" : "text-bone/25"
          }`}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        {item?.damage && (
          <div
            className="relative"
            onMouseEnter={() => setModHover(true)}
            onMouseLeave={() => setModHover(false)}
          >
            <button
              type="button"
              onClick={onBadgeClick}
              className={`shrink-0 border px-1.5 py-0.5 font-display text-[0.65rem] uppercase tracking-wider transition-colors ${
                copied
                  ? "border-bone bg-bone text-ink"
                  : modOpen
                    ? "border-hazard bg-hazard/10 text-hazard"
                    : "border-hazard/40 text-hazard/90 hover:border-hazard hover:text-hazard"
              }`}
              title={`Copy /roll ${formatDamage(item.damage, item.damageMod)} to clipboard`}
              aria-label={`Copy ${item.name} damage roll`}
            >
              {copied ? "Copied" : formatDamage(item.damage, item.damageMod)}
            </button>
            {modOpen && (
              <div className="absolute left-0 top-full z-30 pt-1">
                <div className="w-52 border-2 border-hazard/50 bg-ink p-2 shadow-brutal">
                  <div className="mb-2 text-center font-display text-lg text-hazard/90">
                    {formatDamage(item.damage, mod)}
                  </div>

                  <div className="mb-1 flex items-center gap-1">
                    <span className="w-8 font-display text-[0.6rem] uppercase tracking-wider text-bone/40">
                      Die
                    </span>
                    <button
                      type="button"
                      onClick={() => setDamage(stepDie(item.damage!, -1))}
                      disabled={!canStepDie(item.damage!, -1)}
                      className="flex h-9 w-9 shrink-0 items-center justify-center border-2 border-hazard/40 font-display text-hazard/90 hover:border-hazard hover:bg-hazard hover:text-ink disabled:cursor-not-allowed disabled:border-bone/15 disabled:text-bone/20 disabled:hover:bg-transparent"
                      aria-label="Step damage die down"
                    >
                      −
                    </button>
                    <span className="flex-1 text-center font-display text-base text-bone">
                      {item.damage}
                    </span>
                    <button
                      type="button"
                      onClick={() => setDamage(stepDie(item.damage!, 1))}
                      disabled={!canStepDie(item.damage!, 1)}
                      className="flex h-9 w-9 shrink-0 items-center justify-center border-2 border-hazard/40 font-display text-hazard/90 hover:border-hazard hover:bg-hazard hover:text-ink disabled:cursor-not-allowed disabled:border-bone/15 disabled:text-bone/20 disabled:hover:bg-transparent"
                      aria-label="Step damage die up"
                    >
                      +
                    </button>
                  </div>

                  <div className="flex items-center gap-1">
                    <span className="w-8 font-display text-[0.6rem] uppercase tracking-wider text-bone/40">
                      Mod
                    </span>
                    <button
                      type="button"
                      onClick={() => setMod(mod - 1)}
                      className="flex h-9 w-9 shrink-0 items-center justify-center border-2 border-hazard/40 font-display text-hazard/90 hover:border-hazard hover:bg-hazard hover:text-ink"
                      aria-label="Decrease damage modifier"
                    >
                      −
                    </button>
                    <span className="flex-1 text-center font-display text-base text-bone">
                      {formatMod(mod)}
                    </span>
                    <button
                      type="button"
                      onClick={() => setMod(mod + 1)}
                      className="flex h-9 w-9 shrink-0 items-center justify-center border-2 border-hazard/40 font-display text-hazard/90 hover:border-hazard hover:bg-hazard hover:text-ink"
                      aria-label="Increase damage modifier"
                    >
                      +
                    </button>
                  </div>

                  {mod !== 0 && (
                    <button
                      type="button"
                      onClick={() => setMod(0)}
                      className="mt-2 w-full border border-bone/30 py-1 font-display text-xs uppercase text-bone/60 hover:border-bone hover:text-bone"
                    >
                      Reset mod
                    </button>
                  )}
                  <div className="mt-2 text-center font-display text-[0.6rem] uppercase tracking-wider text-bone/40">
                    Click die to copy
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
        <input
          ref={inputRef}
          className="h-11 min-w-0 flex-1 bg-transparent text-bone placeholder:text-bone/20 focus:outline-none"
          placeholder="—"
          value={value}
          onChange={(e) => setName(e.target.value)}
          onFocus={() => setCatalogOpen(true)}
          onKeyDown={onCatalogKeyDown}
        />
        {item?.ammoKind && item.count !== undefined && (
          <span
            className={`shrink-0 border px-1.5 py-0.5 font-display text-[0.7rem] tabular-nums ${
              item.count > 0
                ? "border-bone/30 text-bone/70"
                : "border-blood/30 text-blood/70"
            }`}
            aria-label={`${item.count} ${item.ammoKind}s remaining`}
          >
            × {item.count}
          </span>
        )}
        {item?.ammoType && (() => {
          const remaining = ammoRemaining(item.ammoType);
          const canFire = remaining > 0;
          return (
            <button
              type="button"
              onClick={() => onFire(item.ammoType!)}
              disabled={!canFire}
              aria-label={
                canFire
                  ? `Fire ${item.name} (${remaining} ${item.ammoType}s left)`
                  : `${item.name} out of ${item.ammoType}s`
              }
              className={`shrink-0 border px-1.5 py-0.5 font-display text-[0.65rem] uppercase tracking-wider transition-colors ${
                canFire
                  ? "border-blood/60 text-blood hover:border-blood hover:bg-blood hover:text-bone"
                  : "cursor-not-allowed border-bone/15 text-bone/20"
              }`}
            >
              Fire
            </button>
          );
        })()}
      </div>
      {item?.note && (
        <div className="px-2 pb-1 pl-11 text-xs text-bone/50">{item.note}</div>
      )}

      {showCatalog && matches.length > 0 && (
        <div className="absolute left-0 right-0 top-full z-20 mt-1 max-h-72 overflow-y-auto border-2 border-bone/30 bg-ink shadow-brutal">
          {matches.map((c, i) => (
            <button
              key={c.name}
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                pick(c);
              }}
              onMouseEnter={() => setActiveIdx(i)}
              className={`flex w-full items-baseline gap-2 px-2 py-1.5 text-left ${
                i === activeIdx ? "bg-hazard/15" : ""
              }`}
            >
              <span className="w-9 shrink-0 text-right font-display text-[0.65rem] uppercase tracking-wider text-hazard/80">
                {c.damage ?? ""}
              </span>
              <span className="flex-1 truncate text-bone">{c.name}</span>
              {c.note && (
                <span className="hidden flex-1 truncate text-xs text-bone/40 sm:inline">
                  {c.note}
                </span>
              )}
              <span className="shrink-0 font-display text-xs text-bone/50">
                {c.priceNote ??
                  (c.priceSilver !== undefined ? `${c.priceSilver}s` : "")}
              </span>
            </button>
          ))}
        </div>
      )}
    </li>
  );
}
