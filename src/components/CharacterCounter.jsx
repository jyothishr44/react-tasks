import { useState } from "react";

export default function CharacterCounter() {
  let LIMIT = 20;
  const [text, setText] = useState("");

  let remaining = LIMIT - text.length;

  return (
    <>
      <textarea
        value={text}
        maxLength={LIMIT}
        onChange={(e) => setText(e.target.value)}
        placeholder="type maximum of 20 characters.."
      />

      <p style={{ color: remaining <= 5 ? "red" : "black" }}>
        Remaining characters: {remaining}
      </p>
    </>
  );
}
