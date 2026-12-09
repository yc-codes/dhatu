import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'Dhatu';
export const appDescription = 'Root components for React apps, built for people and coding agents.';
export const siteUrl = 'https://dhatu-ten.vercel.app';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';

export const gitConfig = {
  user: 'yc-codes',
  repo: 'dhatu',
  branch: 'main',
};

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  return { segments, url: getImageUrl(segments, page.locale) };
}
