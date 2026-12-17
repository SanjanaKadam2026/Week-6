import { useContext } from "react";
import { UserContext } from "../context/UserContext";

function Navbar() {
  const { username } = useContext(UserContext);

  return (
    <nav className="navbar">
      <h2>My React App</h2>
      <p>Welcome, {username}!</p>
    </nav>
  );
}

export default Navbar;