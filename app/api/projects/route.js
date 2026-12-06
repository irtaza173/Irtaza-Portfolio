import { fetchGithubProjects, GITHUB_USER } from '@/lib/projects';

export const revalidate = 3600;

/** GET /api/projects: the same live project list the page uses, as JSON. */
export async function GET() {
  try {
    const projects = await fetchGithubProjects();
    return Response.json(
      { source: 'github', user: GITHUB_USER, generatedAt: new Date().toISOString(), projects },
      { headers: { 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' } },
    );
  } catch (err) {
    return Response.json(
      { error: String(err?.message ?? err), projects: [] },
      { status: 502, headers: { 'Cache-Control': 'public, s-maxage=60' } },
    );
  }
}
