//urls
import { getHomePageUrl } from './appUrls';
//pages
import HomePage from '@/js/containers/pages/HomePage';

export const routes = [{ path: getHomePageUrl(), element: <HomePage /> }];
