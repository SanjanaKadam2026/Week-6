import { Link } from "react-router-dom";

function RepoCard({ repo }) {
  return (
    <article className="repo-card">
      <div className="repo-card-top">
        <span className="repo-icon">◇</span>
        <Link
          to={`/repo/${encodeURIComponent(repo.owner.login)}/${encodeURIComponent(repo.name)}`}
          className="repo-name"
        >
          {repo.name}
        </Link>
        <span className="public-badge">
          {repo.private ? "Private" : "Public"}
        </span>
      </div>

      <p className="repo-description">
        {repo.description || "No description available."}
      </p>

      <div className="repo-meta">
        <span>
          <span className="language-dot">●</span>{" "}
          {repo.language || "Not specified"}
        </span>
        <span>★ {repo.stargazers_count}</span>
        <span>⑂ {repo.forks_count}</span>
      </div>
    </article>
  );
}

export default RepoCard;
