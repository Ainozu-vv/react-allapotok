import React,{useState} from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Érték: {count}</p>
      <button onClick={() => setCount(count + 1)}>Növel</button>
      <button onClick={() => setCount(count - 1)}>Csökkent</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
};

export default Counter;
