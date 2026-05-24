type Props = {
  topText: string;
  bottomText: string;

  setTopText: (text: string) => void;
  setBottomText: (text: string) => void;
};

function TextControls({
  topText,
  bottomText,
  setTopText,
  setBottomText,
}: Props) {
  return (
    <div>

      <input
        type="text"
        placeholder="Top text"
        value={topText}
        onChange={(e) =>
          setTopText(e.target.value)
        }
      />

      <input
        type="text"
        placeholder="Bottom text"
        value={bottomText}
        onChange={(e) =>
          setBottomText(e.target.value)
        }
      />

    </div>
  );
}

export default TextControls;