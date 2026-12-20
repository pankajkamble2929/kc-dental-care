import type { MetadataRoute } from 'next';
import { readdir } from 'node:fs/promises';
import path from 'node:path';

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://kc-dental-care.vercel.app'
).replace(/\/$/, '');

const appDirectory = path.join(process.cwd(), 'app');

async function getPageRoutes(
  directory: string,
  currentRoute = '',
): Promise<string[]> {
  const entries = await readdir(directory, {
    withFileTypes: true,
  });

  const routes: string[] = [];

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;

    // Ignore private folders and parallel routes
    if (entry.name.startsWith('_') || entry.name.startsWith('@')) {
      continue;
    }

    // Ignore dynamic route folders
    if (entry.name.startsWith('[') && entry.name.endsWith(']')) {
      continue;
    }

    // Ignore route groups in the URL
    const isRouteGroup = entry.name.startsWith('(') && entry.name.endsWith(')');

    const routeSegment = isRouteGroup ? '' : `/${entry.name}`;

    const nextRoute = `${currentRoute}${routeSegment}`;

    const folderPath = path.join(directory, entry.name);

    const files = await readdir(folderPath);

    if (files.some((file) => /^page\.(tsx|ts|jsx|js|mdx)$/.test(file))) {
      routes.push(nextRoute || '/');
    }

    const nestedRoutes = await getPageRoutes(folderPath, nextRoute);

    routes.push(...nestedRoutes);
  }

  return routes;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes = await getPageRoutes(appDirectory);

  return [...new Set(['/', ...routes])].map((route) => ({
    url: `${siteUrl}${route === '/' ? '' : route}/`,
    lastModified: new Date(),
    changeFrequency: route === '/' ? 'weekly' : 'yearly',
    priority: route === '/' ? 1 : 0.5,
  }));
}
