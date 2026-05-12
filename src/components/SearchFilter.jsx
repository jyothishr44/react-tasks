import { useState } from "react";

export default function SearchFilter() {
  const users = ["Ram", "Jyothish", "Balu", "Mai", "Venky", "Krishna"];
  const [search, setSearch] = useState("");

  const filteredUsers = users.filter((user) =>
    user.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div>
      <input
        type="text"
        placeholder="Search Here.."
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredUsers.map((user, index) => (
        <h3 key={index}>{user}</h3>
      ))}
    </div>
  );
}
