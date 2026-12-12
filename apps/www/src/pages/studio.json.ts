import { siteUrl } from '@/lib/shared';
import { componentName, installDesigns, templates } from '@/lib/studio';
import { studioDesigns } from '@/lib/studio-catalogue';

export const prerender = true;

export function GET() {
  return Response.json({
    setup: `${siteUrl}/docs/installation.md`,
    designs: studioDesigns.map((design) => ({
      ...design,
      install: `bunx ${installDesigns([design])}`,
      usage: `import ${componentName(design.id)} from '@/components/${design.id}';`,
      registry: `${siteUrl}/r/${design.id}.json`,
      preview: `${siteUrl}/workspace?design=${design.id}`,
    })),
    templates,
  });
}
