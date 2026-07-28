import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Profile() {
  const { user, logout } = useContext(AuthContext);

  return (
    <div>
      <h1>Profile Page</h1>

      {user && (
        <div>
          <h2>{user.name}</h2>

          <p>{user.email}</p>

          <button onClick={logout}>Logout</button>
        </div>
      )}
    </div>
  );
}

export default Profile;
