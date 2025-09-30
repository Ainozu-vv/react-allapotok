import { useState } from "react";

const CelsiusToFahrenheit = () => {
  const [c, setC] = useState(0);
  const f = c * 9 / 5 + 32; // derived state

  return (
    <div>
      <label>
        °C: <input type="number" value={c} onChange={(e) => setC(Number(e.target.value))} />
      </label>
      <p>Fahrenheit: {f}</p>
    </div>
  );
}
export default CelsiusToFahrenheit