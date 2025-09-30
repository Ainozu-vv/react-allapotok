import { useState } from "react";

const DynamicForm = () => {
 const [fields, setFields] = useState([{ value: "" }]);

  const addField = () => setFields([...fields, { value: "" }]);

  const updateField = (index, newValue) => {
    const updated = fields.map((f, i) =>
      i === index ? { ...f, value: newValue } : f
    );
    setFields(updated);
  };

  return (
    <div>
      {fields.map((f, i) => (
        <input
          key={i}
          value={f.value}
          onChange={(e) => updateField(i, e.target.value)}
          placeholder={`Mező ${i + 1}`}
        />
      ))}
      <button onClick={addField}>+ Mező hozzáadása</button>
      <p>Értékek: {fields.map(f => f.value).join(", ")}</p>
    </div>
  );
}
export default DynamicForm