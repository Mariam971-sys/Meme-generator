type Props = {
  onSelect: (image: string) => void;
};

function MemePicker({ onSelect }: Props) {
  const memes = [
    "/meme1.png",
    "/meme2.png",
    "/meme3.png",
  ];

  return (
    <div>
      <h2>Välj Meme</h2>

      {memes.map((meme) => (
        <img
          key={meme}
          src={meme}
          alt="meme"
          width={200}
          onClick={() => onSelect(meme)}
          style={{
            cursor: "pointer",
            margin: "10px",
          }}
        />
      ))}
    </div>
  );
}

export default MemePicker;