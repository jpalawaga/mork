import type { Pool as PoolType } from "../types";

interface Props {
  label: string;
  value: PoolType;
  onChange: (pool: PoolType) => void;
  accent: "blood" | "hazard" | "rot";
}

const ACCENT = {
  blood: { ring: "border-blood/60", btn: "border-blood/40", text: "text-blood", bar: "bg-blood/90" },
  hazard: { ring: "border-hazard/60", btn: "border-hazard/40", text: "text-hazard", bar: "bg-hazard/90" },
  rot: { ring: "border-rot/60", btn: "border-rot/40", text: "text-rot", bar: "bg-rot/90" },
} as const;

export default function Pool({ label, value, onChange, accent }: Props) {
  const a = ACCENT[accent];
  const pct =
    value.max > 0 ? Math.max(0, Math.min(100, (value.current / value.max) * 100)) : 0;

  return (
    <div className={`panel border-2 ${a.ring} space-y-2`}>
      <span className={`label ${a.text}`}>{label}</span>
      <div className="flex items-center gap-2">
        <button
          type="button"
          className={`flex h-11 w-11 shrink-0 items-center justify-center border-2 ${a.btn} font-display text-lg ${a.text} hover:bg-current hover:text-ink`}
          onClick={() =>
            onChange({ ...value, current: Math.max(-999, value.current - 1) })
          }
          aria-label={`Decrease ${label}`}
        >
          −
        </button>
        <input
          type="number"
          inputMode="numeric"
          className={`input-field h-11 min-w-0 flex-1 text-center font-display text-2xl ${a.text}`}
          value={value.current}
          onFocus={(e) => e.target.select()}
          onChange={(e) =>
            onChange({ ...value, current: Number(e.target.value) || 0 })
          }
          aria-label={`${label} current`}
        />
        <button
          type="button"
          className={`flex h-11 w-11 shrink-0 items-center justify-center border-2 ${a.btn} font-display text-lg ${a.text} hover:bg-current hover:text-ink`}
          onClick={() =>
            onChange({
              ...value,
              current: Math.min(value.max, value.current + 1),
            })
          }
          aria-label={`Increase ${label}`}
        >
          +
        </button>
        <span className="font-display text-xl text-bone/40">/</span>
        <input
          type="number"
          inputMode="numeric"
          className="input-field h-11 w-14 text-center font-display text-lg text-bone/70"
          value={value.max}
          min={0}
          aria-label={`${label} max`}
          onFocus={(e) => e.target.select()}
          onChange={(e) => {
            const max = Math.max(0, Number(e.target.value) || 0);
            onChange({ max, current: Math.min(value.current, max) });
          }}
        />
      </div>
      <div className="meter">
        <span className={a.bar} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
