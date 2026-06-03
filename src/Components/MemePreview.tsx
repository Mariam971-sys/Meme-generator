import { Rnd } from "react-rnd";

type MemeText = {
  id: number;
  value: string;
  size: number;
};

type Props = {
  image: string;
  texts: MemeText[];
};

function MemePreview({
  image,
  texts,
}: Props) {
  return (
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
        src={image}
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
  );
}

export default MemePreview;