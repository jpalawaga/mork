import { useStore } from "../store";

export default function CharacterPicker() {
  const characters = useStore((s) => s.characters);
  const newCharacter = useStore((s) => s.newCharacter);
  const selectCharacter = useStore((s) => s.selectCharacter);
  const deleteCharacter = useStore((s) => s.deleteCharacter);

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="font-display text-3xl uppercase text-hazard sm:text-4xl">
          Mörk Borg
        </h1>
        <p className="text-xs uppercase tracking-widest text-bone/60">
          // your doomed inventory of scvm
        </p>
        <div className="hazard-bar" />
      </header>

      {characters.length === 0 ? (
        <p className="text-bone/70">No characters. The world ends anyway.</p>
      ) : (
        <ul className="space-y-2">
          {characters.map((c) => (
            <li
              key={c.id}
              className="flex items-stretch justify-between border-2 border-bone bg-ink"
            >
              <button
                type="button"
                className="flex-1 px-3 py-3 text-left font-display uppercase text-hazard"
                onClick={() => selectCharacter(c.id)}
              >
                {c.name || "Unnamed Scvm"}
              </button>
              <button
                type="button"
                className="flex h-auto min-h-[44px] items-center border-l-2 border-blood px-4 font-display text-sm uppercase text-blood hover:bg-blood hover:text-bone"
                onClick={() => {
                  if (confirm(`Delete ${c.name || "this character"}?`)) {
                    deleteCharacter(c.id);
                  }
                }}
              >
                Kill
              </button>
            </li>
          ))}
        </ul>
      )}

      <button
        type="button"
        className="btn-hazard w-full text-lg"
        onClick={() => newCharacter()}
      >
        + New Scvm
      </button>
    </div>
  );
}
