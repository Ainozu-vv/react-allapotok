import { useState } from "react";

const FontSizer = () => {
  const [size, setSize] = useState(16);

  return (
    <div>
      <div style={{ fontSize: size }}>
        Ez a szöveg mérete változik.
      </div>
      <button onClick={() => setSize(size + 2)}>Nagyobb</button>
      <button onClick={() => setSize(Math.max(8, size - 2))}>Kisebb</button>
      <p>Aktuális méret: {size}px</p>
    </div>
  );
}
export default FontSizer