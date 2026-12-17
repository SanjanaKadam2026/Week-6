import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import RepoCard from "../components/RepoCard";
import { getUser, getUserRepos } from "../utils/githubApi";

function Profile() {
  const { username } = useParams();

  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sortBy, setSortBy] = useState("updated");

  useEffect(() => {
    let cancelled = false;

    async function loadProfile() {
      setLoading(true);
      setError("");
      setUser(null);
      setRepos([]);

      try {
        const [userData, repoData] = await Promise.all([
          getUser(username),
          getUserRepos(username),
        ]);

        if (!cancelled) {
          setUser(userData);
          setRepos(repoData);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadProfile();

    return () => {
      cancelled = true;
    };
  }, [username]);

  const sortedRepos = [...repos].sort((a, b) => {
    if (sortBy === "stars") {
      return b.stargazers_count - a.stargazers_count;
    }

    if (sortBy === "name") {
      return a.name.localeCompare(b.name);
    }

    return new Date(b.updated_at) - new Date(a.updated_at);
  });

  return (
    <main className="container page-content">
      <div className="page-search">
        <Link to="/" className="back-link">← Home</Link>
        <SearchBar
          key={username}
          initialValue={username}
          onSearch={(value) =>
            (window.location.href = `/user/${encodeURIComponent(value)}`)
          }
        />
      </div>

      {loading && <p className="status-message">Loading profile...</p>}

      {error && (
        <div className="error-panel">
          <h2>Oops! Something went wrong.</h2>
          <p>{error}</p>
          <Link to="/" className="primary-link">Back to Home</Link>
        </div>
      )}

      {!loading && user && (
        <>
          <section className="profile-panel">
            <img
              className="avatar"
              src={user.avatar_url}
              alt={`${user.login}'s avatar`}
            />

            <div className="profile-info">
              <span className="hero-label">GITHUB DEVELOPER</span>
              <h1>{user.name || user.login}</h1>
              <p className="username">@{user.login}</p>
              <p className="bio">
                {user.bio || "This developer hasn't added a bio yet."}
              </p>

              {user.location && (
                <p className="profile-detail">⌖ {user.location}</p>
              )}

              {user.company && (
                <p className="profile-detail">▣ {user.company}</p>
              )}

              <div className="stats">
                <div>
                  <strong>{user.public_repos}</strong>
                  <span>Repositories</span>
                </div>
                <div>
                  <strong>{user.followers}</strong>
                  <span>Followers</span>
                </div>
                <div>
                  <strong>{user.following}</strong>
                  <span>Following</span>
                </div>
              </div>

              <a
                className="primary-link"
                href={user.html_url}
                target="_blank"
                rel="noreferrer"
              >
                View GitHub Profile ↗
              </a>
            </div>
          </section>

          <section className="repositories">
            <div className="section-heading">
              <div>
                <h2>Repositories</h2>
                <p>Public projects from @{user.login}</p>
              </div>

              <label className="sort-control">
                Sort by
                <select
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value)}
                >
                  <option value="updated">Recently updated</option>
                  <option value="stars">Most stars</option>
                  <option value="name">Name</option>
                </select>
              </label>
            </div>

            {repos.length === 0 ? (
              <p className="status-message">
                No public repositories found.
              </p>
            ) : (
              <div className="repo-grid">
                {sortedRepos.map((repo) => (
                  <RepoCard key={repo.id} repo={repo} />
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </main>
  );
}

export default Profile;
