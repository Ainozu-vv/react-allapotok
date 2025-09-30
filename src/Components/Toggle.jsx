import { useState } from "react";

const Toggle = () => {
  const [visible, setVisible] = useState(true);

  return (
    <div>
      <button onClick={() => setVisible(!visible)}>
        {visible ? "Elrejt" : "Mutat"}
      </button>
      {visible && <p>Most látszom 👀</p>}
    </div>
  );
}
export default Toggle