import { useState } from "react";

const MultiplicationTable = () => {
  const [n, setN] = useState(1);

  return (
    <div>
      <label>
        Szám: <input type="number" value={n} onChange={(e) => setN(Number(e.target.value))} />
      </label>
      <ul>
        {[1,2,3,4,5,6,7,8,9,10].map(i => (
          <li key={i}>{n} × {i} = {n * i}</li>
        ))}
      </ul>
    </div>
  );
}
export default MultiplicationTable