import { useState } from "react";

function App() {
  const [selectedMeme, setSelectedMeme] = useState<string>("");
  const [showPicker, setShowPicker] = useState(false);

  function chooseMeme(meme: string) {
    setSelectedMeme(meme);
    setShowPicker(false);
  }

  return (
    <div>
      <h1>Meme Generator</h1>

      <button onClick={() => setShowPicker(true)}>
        Välj meme
      </button>

      {showPicker && (
        <MemePicker onSelect={chooseMeme} />
      )}

      {selectedMeme && (
        <img
          src={selectedMeme}
          width="500"
          alt="Selected meme"
        />
      )}
    </div>
  );
}

export default App;