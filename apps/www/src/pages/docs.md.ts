import type { APIRoute } from 'astro';
import { serveLlms } from '@/lib/llms-files';

// The Markdown of the introduction page, `/docs`.
export const prerender = true;
export const GET: APIRoute = () => serveLlms('/docs.md');
