import { useState } from "react";

export default function ToggleTheme() {
  const [dark, setDark] = useState(false);

  return (
    <div
      style={{
        background: dark ? "black" : "white",
        color: dark ? "white" : "black",
        height: "100vh",
      }}
    >
      Hello Jyothish
      <button onClick={() => setDark(!dark)}>Toggle Theme</button>
    </div>
  );
}
