import { useNavigate } from "react-router-dom";

function UseNavigate() {
  const navigate = useNavigate();

  return (
    <div className="card">
      <h1>useNavigate Hook</h1>
      <p>Click the button to open the user page.</p>

      <button onClick={() => navigate("/user/101")}>
        View User
      </button>
    </div>
  );
}

export default UseNavigate;