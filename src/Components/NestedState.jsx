import { useState } from "react";

const NestedState = () => {
  const [user, setUser] = useState({
    name: "Anna",
    address: {
      city: "Budapest",
      street: "Fő utca 1."
    }
  });

  const updateCity = () => {
    setUser({
      ...user,
      address: {
        ...user.address,
        city: "Debrecen"
      }
    });
  };

  return (
    <div>
      <p>{user.name} címe: {user.address.city}, {user.address.street}</p>
      <button onClick={updateCity}>Költözik Debrecenbe</button>
    </div>
  );
}
export default NestedState