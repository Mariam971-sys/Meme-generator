import { useState } from "react";
import html2canvas from "html2canvas";

import MemePicker from "./Components/MemePicker";
import MemePreview from "./Components/MemePreview";
import TextControls from "./Components/TextControls";

type MemeText = {
  id: number;
  value: string;
  size: number;
};

function App() {
  const [selectedMeme, setSelectedMeme] = useState("");
  const [showPicker, setShowPicker] = useState(false);
  const [texts, setTexts] = useState<MemeText[]>([]);

  function chooseMeme(image: string) {
    setSelectedMeme(image);
    setTexts([]);
    setShowPicker(false);
  }

  function addText() {
    setTexts([
      ...texts,
      {
        id: Date.now(),
        value: "",
        size: 30,
      },
    ]);
  }

  function updateText(id: number, value: string) {
    setTexts(
      texts.map((text) =>
        text.id === id
          ? { ...text, value }
          : text
      )
    );
  }

  function updateSize(id: number, size: number) {
    setTexts(
      texts.map((text) =>
        text.id === id
          ? { ...text, size }
          : text
      )
    );
  }

  function saveMeme() {
    const element = document.querySelector(
      ".meme"
    ) as HTMLElement;

    if (!element) return;

    html2canvas(element).then((canvas) => {
      const link = document.createElement("a");

      link.download = "meme.png";
      link.href = canvas.toDataURL();

      link.click();
    });
  }

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Meme Generator</h1>

      <button
        onClick={() =>
          setShowPicker(!showPicker)
        }
      >
        Välj Meme
      </button>

      {showPicker && (
        <MemePicker
          onSelect={chooseMeme}
        />
      )}

      {selectedMeme && (
        <>
          <MemePreview
            image={selectedMeme}
            texts={texts}
          />

          <br />

          <button onClick={addText}>
            Lägg till text
          </button>

          <br />
          <br />

          <TextControls
            texts={texts}
            updateText={updateText}
            updateSize={updateSize}
          />

          <br />

          <button onClick={saveMeme}>
            Download Meme
          </button>
        </>
      )}
    </div>
  );
}

export default App;