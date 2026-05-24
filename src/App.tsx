import { useState } from "react";
import html2canvas from "html2canvas";
import { Rnd } from "react-rnd";

import MemePicker from "./Components/MemePicker";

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
      texts.map((t) =>
        t.id === id ? { ...t, value } : t
      )
    );
  }

  function updateSize(id: number, size: number) {
    setTexts(
      texts.map((t) =>
        t.id === id ? { ...t, size } : t
      )
    );
  }

  function saveMeme() {
    const element = document.querySelector(".meme") as HTMLElement;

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

      <button onClick={() => setShowPicker(!showPicker)}>
        Välj meme
      </button>

      {showPicker && <MemePicker onSelect={chooseMeme} />}

      {selectedMeme && (
        <>
          <div
            className="meme"
            style={{
              position: "relative",
              display: "inline-block",
              width: "300px",
              marginTop: "20px",
            }}
          >
            <img
              src={selectedMeme}
              alt="meme"
              style={{ width: "100%" }}
            />

            {texts.map((text, i) => (
              <Rnd
                key={text.id}
                default={{
                  x: 40,
                  y: 40 + i * 50,
                  width: 200,
                  height: 60,
                }}
                enableResizing={false}
                bounds="parent"
              >
                <div
                  style={{
                    color: "white",
                    fontSize: `${text.size}px`,
                    textShadow: "2px 2px 4px black",
                    cursor: "move",
                    fontWeight: "bold",
                  }}
                >
                  {text.value}
                </div>
              </Rnd>
            ))}
          </div>

          <br />

          <button onClick={addText}>
            Lägg till text
          </button>

          <br />
          <br />

          {texts.map((text) => (
            <div key={text.id}>
              <input
                placeholder="Text"
                value={text.value}
                onChange={(e) =>
                  updateText(text.id, e.target.value)
                }
              />

              <input
                type="range"
                min="20"
                max="80"
                value={text.size}
                onChange={(e) =>
                  updateSize(text.id, Number(e.target.value))
                }
              />

              <br />
            </div>
          ))}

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