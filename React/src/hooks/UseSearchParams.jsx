import { useSearchParams } from "react-router-dom";

function UseSearchParams() {
  const [searchParams, setSearchParams] = useSearchParams();
  const name = searchParams.get("name") || "";

  return (
    <div className="card">
      <h1>useSearchParams Hook</h1>
      <p>Search name: {name || "No name entered"}</p>

      <button onClick={() => setSearchParams({ name: "Sanjana" })}>
        Search Sanjana
      </button>

      <button onClick={() => setSearchParams({ name: "Rahul" })}>
        Search Rahul
      </button>

      <button onClick={() => setSearchParams({})}>
        Clear Search
      </button>
    </div>
  );
}

export default UseSearchParams;