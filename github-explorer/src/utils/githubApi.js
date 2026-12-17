const BASE_URL = "https://api.github.com";

async function request(url) {
  const response = await fetch(url);

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("GitHub user or repository not found.");
    }

    if (response.status === 403 || response.status === 429) {
      throw new Error("GitHub API rate limit reached. Please try again later.");
    }

    throw new Error("Unable to fetch GitHub data.");
  }

  return response.json();
}

export function getUser(username) {
  return request(
    `${BASE_URL}/users/${encodeURIComponent(username)}`
  );
}

export function getUserRepos(username) {
  return request(
    `${BASE_URL}/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=30`
  );
}

export function getRepo(owner, repo) {
  return request(
    `${BASE_URL}/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`
  );
}
