import { useState } from "react";

const WizardForm = () => {
 const [step, setStep] = useState(1);
  const [data, setData] = useState({ name: "", email: "", age: "" });

  const next = () => setStep(step + 1);
  const prev = () => setStep(step - 1);

  return (
    <div>
      {step === 1 && (
        <input
          placeholder="Név"
          value={data.name}
          onChange={(e) => setData({ ...data, name: e.target.value })}
        />
      )}
      {step === 2 && (
        <input
          placeholder="Email"
          value={data.email}
          onChange={(e) => setData({ ...data, email: e.target.value })}
        />
      )}
      {step === 3 && (
        <input
          placeholder="Kor"
          value={data.age}
          onChange={(e) => setData({ ...data, age: e.target.value })}
        />
      )}
      <div>
        {step > 1 && <button onClick={prev}>Vissza</button>}
        {step < 3 && <button onClick={next}>Tovább</button>}
        {step === 3 && <button onClick={() => alert(JSON.stringify(data))}>Küldés</button>}
      </div>
    </div>
  );
}
export default WizardForm