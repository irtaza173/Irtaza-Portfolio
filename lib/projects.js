/**
 * Builds the portfolio's project list live from GitHub. Every public repo of
 * GITHUB_USER that has a `portfolio.json` file in its root is shown. Delete
 * the file (or set "show": false) to hide a project, and edit it to change
 * the card. The page re-fetches at most once an hour (ISR), so a new repo
 * shows up without a redeploy.
 *
 * Optional env var: GITHUB_TOKEN raises the GitHub API rate limit.
 */
import { openSource as fallbackProjects } from '@/data/resume';

export const GITHUB_USER = 'irtaza173';
export const REVALIDATE_SECONDS = 3600;
const NEW_FOR_DAYS = 45;

const gh = (url) =>
  fetch(url, {
    headers: {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'irtaza-portfolio',
      ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
    },
    signal: AbortSignal.timeout(8000),
    next: { revalidate: REVALIDATE_SECONDS },
  });

async function loadManifest(repo) {
  const base = `https://raw.githubusercontent.com/${repo.full_name}/${repo.default_branch}`;
  try {
    const res = await fetch(`${base}/portfolio.json`, {
      signal: AbortSignal.timeout(6000),
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) return null;
    const m = await res.json();
    if (m.show === false) return null;
    const image = m.image ? (/^https?:\/\//.test(m.image) ? m.image : `${base}/${m.image.replace(/^\.?\//, '')}`) : null;
    const created = new Date(repo.created_at).getTime();
    return {
      name: m.title ?? repo.name.replace(/-/g, ' '),
      subtitle: m.subtitle ?? '',
      description: m.description ?? repo.description ?? '',
      tags: Array.isArray(m.tags) ? m.tags : (repo.topics ?? []).slice(0, 4),
      stack: m.stack ?? repo.language ?? 'Other',
      image,
      live: m.live ?? (repo.homepage || null),
      github: repo.html_url,
      stars: repo.stargazers_count,
      updatedAt: repo.pushed_at,
      isNew: Date.now() - created < NEW_FOR_DAYS * 86_400_000,
      order: Number.isFinite(m.order) ? m.order : 1000,
      createdAt: repo.created_at,
    };
  } catch {
    return null;
  }
}

/** Projects from GitHub, newest manifest order first. Throws if GitHub is unreachable. */
export async function fetchGithubProjects() {
  const listRes = await gh(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&type=owner&sort=pushed`);
  if (!listRes.ok) throw new Error(`GitHub API ${listRes.status}`);
  const repos = (await listRes.json()).filter((r) => !r.fork && !r.private && !r.archived);
  return (await Promise.all(repos.map(loadManifest)))
    .filter(Boolean)
    .sort((a, b) => a.order - b.order || b.createdAt.localeCompare(a.createdAt))
    .map(({ order, createdAt, ...p }) => p);
}

/** Never throws: falls back to the list in data/resume.js so the section is never empty. */
export async function getProjects() {
  try {
    const projects = await fetchGithubProjects();
    if (projects.length) return { projects, source: 'github' };
  } catch {
    /* GitHub hiccup: use the fallback below */
  }
  return { projects: fallbackProjects, source: 'fallback' };
}
