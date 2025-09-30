import { useState } from "react";

const MultiStateForm = () => {
  const [username, setUsername] = useState("");
  const [age, setAge] = useState(0);
  const [isMember, setIsMember] = useState(false);

  return (
    <div>
      <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Név" />
      <input type="number" value={age} onChange={(e) => setAge(Number(e.target.value))} placeholder="Kor" />
      <label>
        <input type="checkbox" checked={isMember} onChange={(e) => setIsMember(e.target.checked)} />
        Tag vagyok
      </label>
      <p>{username}, {age} éves {isMember ? "tag" : "nem tag"}.</p>
    </div>
  );
}
export default MultiStateForm