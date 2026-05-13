import { useStore } from "../store";
import type { Feat } from "../types";
import SectionHead from "./SectionHead";
import FeatRow from "./FeatRow";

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
          {feats.map((f) => (
            <FeatRow
              key={f.id}
              feat={f}
              onUpdate={(patch) => updateFeat(f.id, patch)}
              onRemove={() => removeFeat(f.id)}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
