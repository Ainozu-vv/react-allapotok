import { useState } from "react";

const Calculator = () => {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);

  // derived state: mindig az aktuális a + b
  const sum = a + b;

  return (
    <div>
      <input type="number" value={a} onChange={(e) => setA(Number(e.target.value))} />
      <input type="number" value={b} onChange={(e) => setB(Number(e.target.value))} />
      <p>Összeg: {sum}</p>
    </div>
  );
}
export default Calculator