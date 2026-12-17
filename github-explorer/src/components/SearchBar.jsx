import { useState } from "react";

function SearchBar({ onSearch, loading = false, initialValue = "" }) {
  const [username, setUsername] = useState(initialValue);

  function handleSubmit(event) {
    event.preventDefault();

    const value = username.trim();

    if (value) {
      onSearch(value);
    }
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <span className="search-icon">⌕</span>

      <input
        type="text"
        value={username}
        onChange={(event) => setUsername(event.target.value)}
        placeholder="Enter GitHub username..."
        aria-label="GitHub username"
      />

      <button type="submit" disabled={loading || !username.trim()}>
        {loading ? "Searching..." : "Search"}
      </button>
    </form>
  );
}

export default SearchBar;
