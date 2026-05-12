import { useState } from "react";

export default function TogglePasswordVisibility() {
  const [show, setShow] = useState(false);

  return (
    <>
      <input
        type={show ? "text" : "password"}
        placeholder="enter ur password here.."
      />

      <button onClick={() => setShow(!show)}>{show ? "Hide" : "Show"}</button>
    </>
  );
}
