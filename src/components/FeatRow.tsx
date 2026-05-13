import { useEffect, useMemo, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import type { Feat } from "../types";
import {
  searchFeats,
  formatFeatDesc,
  type FeatEntry,
} from "../feats-catalog";

interface Props {
  feat: Feat;
  onUpdate: (patch: Partial<Feat>) => void;
  onRemove: () => void;
}

export default function FeatRow({ feat, onUpdate, onRemove }: Props) {
  const [open, setOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [flavorHover, setFlavorHover] = useState(false);
  const [flavorPinned, setFlavorPinned] = useState(false);
  const containerRef = useRef<HTMLLIElement>(null);
  const flavorRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const matches = useMemo(() => searchFeats(feat.name), [feat.name]);
  const flavorVisible = flavorHover || flavorPinned;

  useEffect(() => {
    setActiveIdx(0);
  }, [feat.name, open]);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  useEffect(() => {
    if (!flavorPinned) return;
    const click = (e: MouseEvent) => {
      if (!flavorRef.current?.contains(e.target as Node))
        setFlavorPinned(false);
    };
    const key = (e: KeyboardEvent | globalThis.KeyboardEvent) => {
      if ((e as globalThis.KeyboardEvent).key === "Escape")
        setFlavorPinned(false);
    };
    document.addEventListener("mousedown", click);
    window.addEventListener("keydown", key as EventListener);
    return () => {
      document.removeEventListener("mousedown", click);
      window.removeEventListener("keydown", key as EventListener);
    };
  }, [flavorPinned]);

  function pick(entry: FeatEntry) {
    onUpdate({
      name: entry.name,
      desc: formatFeatDesc(entry),
      flavor: entry.flavor || undefined,
    });
    setOpen(false);
    inputRef.current?.blur();
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (!open) {
      if (e.key === "ArrowDown") {
        setOpen(true);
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
      setOpen(false);
    } else if (e.key === "Tab") {
      setOpen(false);
    }
  }

  const hasContent = feat.name.length > 0 || feat.desc.length > 0;

  return (
    <li
      ref={containerRef}
      className="relative border border-bone/20 bg-ash p-2"
    >
      <div className="flex items-center gap-2">
        <input
          ref={inputRef}
          className="h-10 min-w-0 flex-1 bg-transparent font-display uppercase text-bone placeholder:text-bone/20 focus:outline-none"
          placeholder="Feat name"
          value={feat.name}
          onChange={(e) => onUpdate({ name: e.target.value })}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
        />
        {feat.flavor && (
          <div
            ref={flavorRef}
            className="relative"
            onMouseEnter={() => setFlavorHover(true)}
            onMouseLeave={() => setFlavorHover(false)}
          >
            <button
              type="button"
              onClick={() => setFlavorPinned((p) => !p)}
              aria-label={flavorVisible ? "Hide flavor" : "Show flavor"}
              className={`flex h-5 w-5 shrink-0 items-center justify-center border font-display text-[0.7rem] leading-none transition-colors ${
                flavorVisible
                  ? "border-bone/60 text-bone"
                  : "border-bone/30 text-bone/40 hover:border-bone/60 hover:text-bone/80"
              }`}
            >
              i
            </button>
            {flavorVisible && (
              <div
                role="tooltip"
                className="absolute right-0 top-full z-30 pt-1"
              >
                <p className="w-72 max-w-[80vw] border-2 border-bone/40 bg-ink p-2 text-xs italic text-bone/70 shadow-brutal">
                  {feat.flavor}
                </p>
              </div>
            )}
          </div>
        )}
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={onRemove}
          className="flex h-10 w-10 shrink-0 items-center justify-center text-bone/40 hover:text-blood"
          aria-label="Remove feat"
        >
          ✕
        </button>
      </div>
      {hasContent && (
        <textarea
          className="mt-1 w-full resize-y bg-transparent text-sm text-bone/80 placeholder:text-bone/20 focus:outline-none"
          rows={3}
          placeholder="Description / effect"
          value={feat.desc}
          onChange={(e) => onUpdate({ desc: e.target.value })}
        />
      )}
      {open && matches.length > 0 && (
        <div className="absolute left-0 right-0 top-full z-20 mt-1 max-h-80 overflow-y-auto border-2 border-bone/30 bg-ink shadow-brutal">
          {matches.map((entry, i) => (
            <button
              key={entry.roll}
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                pick(entry);
              }}
              onMouseEnter={() => setActiveIdx(i)}
              className={`flex w-full items-baseline gap-2 px-2 py-1.5 text-left ${
                i === activeIdx ? "bg-hazard/15" : ""
              }`}
            >
              <span className="w-7 shrink-0 font-display text-[0.65rem] uppercase tracking-wider text-hazard/80">
                {entry.roll}
              </span>
              <span className="shrink-0 font-display text-sm uppercase text-bone">
                {entry.name}
              </span>
              {entry.flavor && (
                <span className="hidden flex-1 truncate text-xs italic text-bone/40 lg:inline">
                  {entry.flavor}
                </span>
              )}
            </button>
          ))}
        </div>
      )}
    </li>
  );
}
