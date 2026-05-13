import { useStore, activeCharacter } from "./store";
import CharacterPicker from "./components/CharacterPicker";
import CharacterSheet from "./components/CharacterSheet";

export default function App() {
  const character = useStore(activeCharacter);

  return (
    <div className="mx-auto max-w-5xl px-3 pb-24 pt-4 sm:px-6">
      {character ? (
        <CharacterSheet character={character} />
      ) : (
        <CharacterPicker />
      )}
    </div>
  );
}
