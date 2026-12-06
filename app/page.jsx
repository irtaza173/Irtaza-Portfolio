import { getProjects } from '@/lib/projects';
import Site from '@/components/Site';

// Rebuild the page in the background at most once an hour, so new GitHub
// projects appear without a redeploy, while visitors always get static HTML.
export const revalidate = 3600;

export default async function Page() {
  const data = await getProjects();
  return <Site projectsData={data} />;
}
