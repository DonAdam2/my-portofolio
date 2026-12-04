//urls
import { getAboutPageUrl, getHomePageUrl, getProjectsPageUrl, getSkillsPageUrl } from './appUrls';
//pages
import HomePage from '@/js/containers/pages/HomePage';

export const routes = [
  { path: getHomePageUrl(), element: <HomePage /> },
  { path: getAboutPageUrl(), element: <HomePage sectionId="about" /> },
  { path: getSkillsPageUrl(), element: <HomePage sectionId="skills" /> },
  { path: getProjectsPageUrl(), element: <HomePage sectionId="work" /> },
];
