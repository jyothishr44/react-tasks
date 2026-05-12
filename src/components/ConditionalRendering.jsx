import Login from "./Login";
import Welcome from "./Welcome";

export default function ConditionalRendering() {
  let isLoggedIn = true;

  return <>{isLoggedIn ? <Welcome /> : <Login />}</>;
}
