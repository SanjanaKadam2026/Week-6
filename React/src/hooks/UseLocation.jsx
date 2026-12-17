import { useLocation } from "react-router-dom";

function UseLocation() {
  const location = useLocation();

  return (
    <div className="card">
      <h1>useLocation Hook</h1>
      <p>Current Path: {location.pathname}</p>
      <p>Current Search: {location.search || "No query parameters"}</p>
    </div>
  );
}

export default UseLocation;