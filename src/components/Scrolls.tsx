import { useStore } from "../store";
import type { Scroll } from "../types";
import SectionHead from "./SectionHead";

export default function Scrolls({ scrolls }: { scrolls: Scroll[] }) {
  const addScroll = useStore((s) => s.addScroll);
  const updateScroll = useStore((s) => s.updateScroll);
  const removeScroll = useStore((s) => s.removeScroll);

  return (
    <section className="panel space-y-2">
      <SectionHead
        title="Scrolls"
        accent="rot"
        right={
          <div className="flex gap-1">
            <button
              type="button"
              onClick={() => addScroll("unclean")}
              className="flex h-9 items-center border-2 border-rot/50 px-2 font-display text-xs uppercase text-rot/90 hover:border-rot hover:bg-rot hover:text-ink"
            >
              + Unclean
            </button>
            <button
              type="button"
              onClick={() => addScroll("sacred")}
              className="flex h-9 items-center border-2 border-bone/40 px-2 font-display text-xs uppercase text-bone/80 hover:border-bone hover:bg-bone hover:text-ink"
            >
              + Sacred
            </button>
          </div>
        }
      />
      {scrolls.length === 0 ? (
        <p className="text-xs text-bone/40">No scrolls.</p>
      ) : (
        <ul className="space-y-2">
          {scrolls.map((s) => {
            const hasContent = s.name.length > 0 || s.desc.length > 0;
            return (
              <li
                key={s.id}
                className={`border bg-ash p-2 ${
                  s.kind === "unclean" ? "border-rot/30" : "border-bone/20"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`font-display text-[0.6rem] uppercase tracking-widest ${
                      s.kind === "unclean" ? "text-rot" : "text-bone/70"
                    }`}
                  >
                    {s.kind}
                  </span>
                  <input
                    className="h-10 flex-1 bg-transparent font-display uppercase text-bone placeholder:text-bone/20 focus:outline-none"
                    placeholder="Scroll name"
                    value={s.name}
                    onChange={(e) =>
                      updateScroll(s.id, { name: e.target.value })
                    }
                  />
                  <button
                    type="button"
                    onClick={() => removeScroll(s.id)}
                    className="flex h-10 w-10 shrink-0 items-center justify-center text-bone/40 hover:text-blood"
                    aria-label="Remove scroll"
                  >
                    ✕
                  </button>
                </div>
                {hasContent && (
                  <textarea
                    className="mt-1 w-full resize-none bg-transparent text-sm text-bone/80 placeholder:text-bone/20 focus:outline-none"
                    rows={2}
                    placeholder="Effect"
                    value={s.desc}
                    onChange={(e) =>
                      updateScroll(s.id, { desc: e.target.value })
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
