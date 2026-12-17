import { useContext } from "react";
import { UserContext } from "../context/UserContext";

function Profile() {
  const { username, setUsername } = useContext(UserContext);

  return (
    <div className="card">
      <h2>User Profile</h2>
      <p>Current username: {username}</p>

      <button onClick={() => setUsername("Geetanjali")}>
        Change to Geetanjali
      </button>

      <button onClick={() => setUsername("Sanjana")}>
        Change to Sanjana
      </button>
    </div>
  );
}

export default Profile;