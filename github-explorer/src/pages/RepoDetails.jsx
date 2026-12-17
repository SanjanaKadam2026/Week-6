import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getRepo } from "../utils/githubApi";

function RepoDetails() {
  const { owner, repo } = useParams();

  const [repository, setRepository] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadRepository() {
      setLoading(true);
      setError("");
      setRepository(null);

      try {
        const data = await getRepo(owner, repo);

        if (!cancelled) {
          setRepository(data);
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

    loadRepository();

    return () => {
      cancelled = true;
    };
  }, [owner, repo]);

  return (
    <main className="container page-content">
      <Link to={`/user/${encodeURIComponent(owner)}`} className="back-link">
        ← Back to @{owner}
      </Link>

      {loading && <p className="status-message">Loading repository...</p>}

      {error && (
        <div className="error-panel">
          <h2>Repository not available</h2>
          <p>{error}</p>
          <Link to="/" className="primary-link">Back to Home</Link>
        </div>
      )}

      {!loading && repository && (
        <section className="detail-panel">
          <span className="hero-label">REPOSITORY DETAILS</span>

          <h1 className="detail-title">{repository.name}</h1>

          <p className="detail-owner">
            Owned by{" "}
            <Link to={`/user/${encodeURIComponent(repository.owner.login)}`}>
              @{repository.owner.login}
            </Link>
          </p>

          <p className="detail-description">
            {repository.description || "No description available."}
          </p>

          <div className="detail-stats">
            <div className="stat-card">
              <span>★ Stars</span>
              <strong>{repository.stargazers_count}</strong>
            </div>

            <div className="stat-card">
              <span>⑂ Forks</span>
              <strong>{repository.forks_count}</strong>
            </div>

            <div className="stat-card">
              <span>Issues</span>
              <strong>{repository.open_issues_count}</strong>
            </div>

            <div className="stat-card">
              <span>Language</span>
              <strong>{repository.language || "N/A"}</strong>
            </div>
          </div>

          <div className="detail-extra">
            <p>
              <strong>Visibility:</strong>{" "}
              {repository.private ? "Private" : "Public"}
            </p>

            <p>
              <strong>Default branch:</strong> {repository.default_branch}
            </p>

            <p>
              <strong>Created:</strong>{" "}
              {new Date(repository.created_at).toLocaleDateString()}
            </p>

            <p>
              <strong>Last updated:</strong>{" "}
              {new Date(repository.updated_at).toLocaleDateString()}
            </p>

            {repository.license && (
              <p>
                <strong>License:</strong> {repository.license.name}
              </p>
            )}
          </div>

          <a
            className="primary-link"
            href={repository.html_url}
            target="_blank"
            rel="noreferrer"
          >
            Open Repository on GitHub ↗
          </a>
        </section>
      )}
    </main>
  );
}

export default RepoDetails;
