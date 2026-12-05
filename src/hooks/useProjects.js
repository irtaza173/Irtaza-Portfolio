import { useEffect, useState } from 'react';
import { openSource as fallbackProjects } from '../data/resume';

const CACHE_KEY = 'portfolio:projects:v1';
const CACHE_MS = 10 * 60 * 1000;

let inflight = null;

function loadProjects() {
  inflight ??= fetch('/api/projects')
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
    .then((data) => {
      if (!data.projects?.length) throw new Error('empty');
      try {
        sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), projects: data.projects }));
      } catch {
        /* storage unavailable */
      }
      return data.projects;
    });
  return inflight;
}

function readCache() {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const { at, projects } = JSON.parse(raw);
    return Date.now() - at < CACHE_MS && projects?.length ? projects : null;
  } catch {
    return null;
  }
}

/**
 * Projects come live from GitHub through /api/projects (each repo's portfolio.json).
 * The list in data/resume.js is only a fallback for local dev or a GitHub outage,
 * so the section is never empty.
 */
export function useProjects() {
  const cached = readCache();
  const [state, setState] = useState({
    projects: cached ?? fallbackProjects,
    source: cached ? 'github' : 'fallback',
    loading: !cached,
  });

  useEffect(() => {
    if (cached) return;
    let cancelled = false;
    loadProjects()
      .then((projects) => {
        if (!cancelled) setState({ projects, source: 'github', loading: false });
      })
      .catch(() => {
        if (!cancelled) setState((s) => ({ ...s, loading: false }));
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return state;
}
