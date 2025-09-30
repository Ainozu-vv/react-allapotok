import { useState } from "react";

const ProfileForm = () => {
  const [profile, setProfile] = useState({ name: "", age: 0 });

  return (
    <div>
      <input
        type="text"
        placeholder="Név"
        value={profile.name}
        onChange={(e) => setProfile({ ...profile, name: e.target.value })}
      />
      <input
        type="number"
        placeholder="Kor"
        value={profile.age}
        onChange={(e) => setProfile({ ...profile, age: Number(e.target.value) })}
      />
      <p>{profile.name} {profile.age} éves</p>
    </div>
  );
}
export default ProfileForm