import { useState } from "react";

const UndoRedo = () => {
  const [history, setHistory] = useState(["Kezdet"]);
  const [index, setIndex] = useState(0);

  const addState = (value) => {
    const newHistory = history.slice(0, index + 1).concat(value);
    setHistory(newHistory);
    setIndex(newHistory.length - 1);
  };

  return (
    <div>
      <p>Jelenlegi: {history[index]}</p>
      <button onClick={() => addState("Új állapot " + (history.length))}>+ Új</button>
      <button onClick={() => setIndex(Math.max(index - 1, 0))} disabled={index === 0}>Undo</button>
      <button onClick={() => setIndex(Math.min(index + 1, history.length - 1))} disabled={index === history.length - 1}>Redo</button>
    </div>
  );
}
export default UndoRedo