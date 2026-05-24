type Props = {
  topText: string;
  bottomText: string;

  topSize: number;
  bottomSize: number;

  setTopText: (text: string) => void;
  setBottomText: (text: string) => void;

  setTopSize: (size: number) => void;
  setBottomSize: (size: number) => void;
};

function TextControls({
  topText,
  bottomText,
  topSize,
  bottomSize,
  setTopText,
  setBottomText,
  setTopSize,
  setBottomSize,
}: Props) {
  return (
    <div>

      <h3>Top Text</h3>

      <input
        type="text"
        placeholder="Top text"
        value={topText}
        onChange={(e) =>
          setTopText(e.target.value)
        }
      />

      <br />

      <input
        type="range"
        min="20"
        max="80"
        value={topSize}
        onChange={(e) =>
          setTopSize(
            Number(
              e.target.value
            )
          )
        }
      />

      <br />
      <br />

      <h3>Bottom Text</h3>

      <input
        type="text"
        placeholder="Bottom text"
        value={bottomText}
        onChange={(e) =>
          setBottomText(
            e.target.value
          )
        }
      />

      <br />

      <input
        type="range"
        min="20"
        max="80"
        value={bottomSize}
        onChange={(e) =>
          setBottomSize(
            Number(
              e.target.value
            )
          )
        }
      />

    </div>
  );
}

export default TextControls;