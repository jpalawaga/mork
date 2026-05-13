import { useStore } from "../store";
import type { Feat } from "../types";
import SectionHead from "./SectionHead";

export default function Feats({ feats }: { feats: Feat[] }) {
  const addFeat = useStore((s) => s.addFeat);
  const updateFeat = useStore((s) => s.updateFeat);
  const removeFeat = useStore((s) => s.removeFeat);

  return (
    <section className="panel space-y-2">
      <SectionHead
        title="Feats"
        right={
          <button
            type="button"
            onClick={addFeat}
            className="flex h-9 items-center border-2 border-hazard/50 px-3 font-display text-xs uppercase text-hazard/90 hover:border-hazard hover:bg-hazard hover:text-ink"
          >
            + Add
          </button>
        }
      />
      {feats.length === 0 ? (
        <p className="text-xs text-bone/40">None yet.</p>
      ) : (
        <ul className="space-y-2">
          {feats.map((f) => {
            const hasContent = f.name.length > 0 || f.desc.length > 0;
            return (
              <li key={f.id} className="border border-bone/20 bg-ash p-2">
                <div className="flex items-center gap-2">
                  <input
                    className="h-10 flex-1 bg-transparent font-display uppercase text-bone placeholder:text-bone/20 focus:outline-none"
                    placeholder="Feat name"
                    value={f.name}
                    onChange={(e) =>
                      updateFeat(f.id, { name: e.target.value })
                    }
                  />
                  <button
                    type="button"
                    onClick={() => removeFeat(f.id)}
                    className="flex h-10 w-10 shrink-0 items-center justify-center text-bone/40 hover:text-blood"
                    aria-label="Remove feat"
                  >
                    ✕
                  </button>
                </div>
                {hasContent && (
                  <textarea
                    className="mt-1 w-full resize-none bg-transparent text-sm text-bone/80 placeholder:text-bone/20 focus:outline-none"
                    rows={2}
                    placeholder="Description / effect"
                    value={f.desc}
                    onChange={(e) =>
                      updateFeat(f.id, { desc: e.target.value })
                    }
                  />
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
