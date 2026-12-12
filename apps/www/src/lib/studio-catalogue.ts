// Build-time only. The editor receives just the metadata it can search, never the registry or source.
import registry from '../../registry.json';

export const studioDesigns = registry.items
  .filter((item) => item.categories?.includes('studio'))
  .map((item) => {
    const category = item.categories?.find((value) => value !== 'studio');
    const file = item.files?.[0];
    if (!category || !file || file.type !== 'registry:component')
      throw new Error(`Invalid Studio design: ${item.name}`);
    return {
      id: item.name,
      title: item.title,
      description: item.description,
      category: category[0].toUpperCase() + category.slice(1),
      components: item.registryDependencies?.map((name) => name.replace('@dhatu/', '')) ?? [],
      framed: file.path.includes('/examples/') && category !== 'data',
    };
  });

export type Design = (typeof studioDesigns)[number];
