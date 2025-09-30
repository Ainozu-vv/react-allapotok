import { useState } from "react";

const LikeButton = () => {
  const [likes, setLikes] = useState(0);

  const times = Math.floor(likes / 10); // hányszor van meg a 10-es
  const text = times > 0 ? "Nagyon ".repeat(times) + "népszerű vagy!" : "";

  return (
    <div>
      <button onClick={() => setLikes(likes + 1)}>👍 Like</button>
      <p>Like-ok: {likes}</p>
      {times > 0 && <p><strong>{text}</strong></p>}
    </div>
  );
}
export default LikeButton