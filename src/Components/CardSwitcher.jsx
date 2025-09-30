import { useState } from "react";

const CardSwitcher = () => {
  const cards = ["Első kártya", "Második kártya", "Harmadik kártya"];
  const [idx, setIdx] = useState(0);

  const next = () => setIdx((idx + 1) % cards.length);

  return (
    <div>
      <div style={{ padding: 12, border: "1px solid #ccc", borderRadius: 8 }}>
        {cards[idx]}
      </div>
      <button onClick={next} style={{ marginTop: 8 }}>Következő</button>
    </div>
  );
}

export default CardSwitcher