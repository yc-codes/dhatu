import type { APIRoute } from 'astro';
import { serveLlms } from '@/lib/llms-files';

export const prerender = true;
export const GET: APIRoute = () => serveLlms('/llms-full.txt');
