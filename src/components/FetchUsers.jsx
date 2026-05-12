import { useEffect, useState } from "react";

export default function FetchUsers() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8081/api/users/all")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch(console.error);
  }, []);
  return (
    <>
      {users.length && <h2>Fetched Users:-</h2>}
      {users.map((user) => (
        <h3 key={user.id}>{user.name}</h3>
      ))}
    </>
  );
}
