import { useState } from "react";

const NameInput = () => {
  const [name, setName] = useState("");

  return (
    <div>
      <input 
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)} 
        placeholder="Írj be egy nevet..."
      />
      <p>Beírt név: {name}</p>
    </div>
  );
}

export default NameInput