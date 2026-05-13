import { useStore } from "../store";
import type { InventoryItem } from "../types";
import SectionHead from "./SectionHead";
import InventoryRow from "./InventoryRow";

interface Props {
  inventory: (InventoryItem | null)[];
  capacity: number;
}

export default function Inventory({ inventory, capacity }: Props) {
  const setSlot = useStore((s) => s.setSlot);

  const slots: (InventoryItem | null)[] = [];
  for (let i = 0; i < capacity; i++) {
    slots.push(inventory[i] ?? null);
  }

  const usedCount = inventory.filter((s) => s !== null).length;
  const pct = capacity > 0 ? Math.min(100, (usedCount / capacity) * 100) : 0;

  return (
    <section className="panel space-y-2">
      <SectionHead
        title="Inventory"
        right={
          <span className="font-display text-sm text-bone/70">
            {usedCount}
            <span className="text-bone/30"> / {capacity}</span>
          </span>
        }
      />
      {usedCount > 0 && (
        <div className="meter">
          <span className="bg-hazard/80" style={{ width: `${pct}%` }} />
        </div>
      )}
      <ol className="grid grid-cols-1 gap-1 sm:grid-cols-2">
        {slots.map((slot, i) => (
          <InventoryRow
            key={i}
            index={i}
            item={slot}
            onSet={(item) => setSlot(i, item)}
            onClear={() => setSlot(i, null)}
          />
        ))}
      </ol>
    </section>
  );
}
