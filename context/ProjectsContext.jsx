'use client';
import { createContext, useContext } from 'react';

const ProjectsContext = createContext({ projects: [], source: 'fallback' });

/** Projects are fetched on the server (see lib/projects.js) and shared here. */
export function ProjectsProvider({ value, children }) {
  return <ProjectsContext.Provider value={value}>{children}</ProjectsContext.Provider>;
}

export function useProjects() {
  return useContext(ProjectsContext);
}
