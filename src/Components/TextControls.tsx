type MemeText = {
  id: number;
  value: string;
  size: number;
};

type Props = {
  texts: MemeText[];
  updateText: (
    id: number,
    value: string
  ) => void;
  updateSize: (
    id: number,
    size: number
  ) => void;
};

function TextControls({
  texts,
  updateText,
  updateSize,
}: Props) {
  return (
    <>
      {texts.map((text) => (
        <div key={text.id}>
          <input
            placeholder="Text"
            value={text.value}
            onChange={(e) =>
              updateText(
                text.id,
                e.target.value
              )
            }
          />

          <input
            type="range"
            min="20"
            max="80"
            value={text.size}
            onChange={(e) =>
              updateSize(
                text.id,
                Number(e.target.value)
              )
            }
          />

          <br />
        </div>
      ))}
    </>
  );
}

export default TextControls;