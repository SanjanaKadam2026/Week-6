import { useParams, Link } from "react-router-dom";

function UseParams() {
  const { id } = useParams();

  return (
    <div className="card">
      <h1>useParams Hook</h1>
      <p>User ID: {id}</p>

      <Link className="button" to="/user/202">
        View User 202
      </Link>
    </div>
  );
}

export default UseParams;