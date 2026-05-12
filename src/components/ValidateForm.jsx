import { useState } from "react";

export default function ValidateForm() {
  const [name, setName] = useState("");

  const handleSubmit = () => {
    if (!name.trim()) {
      alert("Name required");
      return;
    }

    setName("");
    alert("Submitted");
  };

  return (
    <>
      <input onChange={(e) => setName(e.target.value)} />

      <button onClick={handleSubmit}>Submit</button>
    </>
  );
}
