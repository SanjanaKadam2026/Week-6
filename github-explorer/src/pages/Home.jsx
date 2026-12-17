import { useNavigate } from "react-router-dom";
import SearchBar from "../components/SearchBar";

function Home() {
  const navigate = useNavigate();

  function handleSearch(username) {
    navigate(`/user/${encodeURIComponent(username)}`);
  }

  return (
    <main className="container home-page">
      <section className="hero">
        <span className="hero-label">
          <span className="live-dot"></span>
          DEVELOPER DISCOVERY
        </span>

        <h1>
          Explore the world of
          <br />
          <span className="gradient-text">GitHub developers.</span>
        </h1>

        <p className="hero-description">
          Discover developer profiles, explore open-source repositories,
          and find your next favorite project.
        </p>

        <SearchBar onSearch={handleSearch} />

        <div className="hero-hint">
          Try searching for <button onClick={() => handleSearch("octocat")}>
            octocat
          </button>
          <span>·</span>
          No login required
        </div>
      </section>

      <section className="features">
        <article className="feature-card">
          <span className="feature-icon">◎</span>
          <h3>Developer profiles</h3>
          <p>Discover public profiles, bios, followers, and activity.</p>
        </article>

        <article className="feature-card">
          <span className="feature-icon">◇</span>
          <h3>Explore repositories</h3>
          <p>Find projects and browse repository information.</p>
        </article>

        <article className="feature-card">
          <span className="feature-icon">★</span>
          <h3>Project insights</h3>
          <p>Check stars, forks, languages, and project links.</p>
        </article>
      </section>
    </main>
  );
}

export default Home;
