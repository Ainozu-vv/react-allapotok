import { useState } from "react";

const DelayedMessage = () => {
  const [message, setMessage] = useState("Várakozás...");

  const startTimer = () => {
    setMessage("3 másodperc múlva frissül...");
    setTimeout(() => {
      setMessage("Kész ✅");
    }, 3000);
  };

  return (
    <div>
      <p>{message}</p>
      <button onClick={startTimer}>Indít</button>
    </div>
  );
}
export default DelayedMessage