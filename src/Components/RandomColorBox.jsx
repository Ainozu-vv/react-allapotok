import { useState } from "react";

const RandomColorBox = () => {
  const [color, setColor] = useState("white");

  const changeColor = () => {
    const random = "#" + Math.floor(Math.random() * 16777215).toString(16);
    setColor(random);
  };

  return (
    <div>
      <div style={{ width: 200, height: 200, backgroundColor: color }}></div>
      <button onClick={changeColor}>Véletlen szín</button>
    </div>
  );
}
export default RandomColorBox