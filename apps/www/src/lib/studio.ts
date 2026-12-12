import type { Design } from './studio-catalogue';

export const templates = [
  { title: 'Analytics', items: ['revenue-card', 'chart-bar', 'chart-area', 'chart-radial'] },
  { title: 'Team settings', items: ['team-directory', 'plan-calculator', 'notification-settings', 'storage-card'] },
  { title: 'Book a review', items: ['review-scheduler', 'combobox-multiple', 'radio-group-demo', 'accordion-demo'] },
  {
    title: 'Project launch',
    items: ['launch-checklist', 'project-notes', 'file-picker-demo', 'rich-text-editor-demo'],
  },
];

// Only registry names may become imports, shell arguments or fetch paths.
export function resolveBoard(catalogue: Design[], ids: string) {
  const items = new Map(catalogue.map((item) => [item.id, item]));
  return [...new Set(ids.split(','))].flatMap((id) => items.get(id) ?? []);
}

export function designMatches(item: Design, query: string) {
  const normalize = (text: string) => text.toLowerCase().replace(/[-\s]+/g, '');
  const term = normalize(query);
  return [item.id, item.title, item.description, item.category, ...item.components].some((value) =>
    normalize(value).includes(term),
  );
}

export const studioChange = 'dhatu-studio-change';

// Studio runs both as a page and in the theme builder's same-origin preview.
// Keep the editor's own theme params out of the embedded URL.
export function studioPath(path: string) {
  const [pathname, search] = path.split('?');
  if (!/^\/workspace(?:\/[\w-]+)*\/?$/.test(pathname)) return '/workspace';
  const params = new URLSearchParams(search);
  for (const key of ['board', 'design', 'thread']) {
    const value = params.get(key);
    if (value && (key === 'board' ? /^[\w,-]+$/ : /^[\w-]+$/).test(value)) return `${pathname}?${key}=${value}`;
  }
  return pathname;
}

export function boardClass(count: number) {
  if (count === 1) return 'mx-auto w-full max-w-md';
  const width = count === 2 || count === 4 ? 'max-w-4xl' : 'max-w-6xl';
  return `mx-auto grid w-full ${width} grid-cols-[repeat(auto-fit,minmax(min(100%,19.5rem),1fr))] items-start gap-4`;
}

export function componentName(id: string) {
  return id
    .split('-')
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join('');
}

export function installDesigns(items: Design[]) {
  return `shadcn@latest add ${items.map((item) => `@dhatu/${item.id}`).join(' ')}`;
}

export function boardCode(items: Design[]) {
  const imports = items.map(({ id }) => `import ${componentName(id)} from '@/components/${id}';`);
  const children = items.map(({ id, title, framed }) => {
    const tag = `<${componentName(id)} />`;
    return framed
      ? `      <section className="grid min-w-0 gap-4 rounded-xl border border-border bg-card p-5 text-card-foreground shadow-xs">
        <h2 className="font-semibold">${title}</h2>
        <div className="flex min-w-0 flex-wrap items-center gap-2 *:max-w-full">
          ${tag}
        </div>
      </section>`
      : `      ${tag}`;
  });
  return `${imports.join('\n')}

export default function StudioBoard() {
  return (
    <div className="${boardClass(items.length)}">
${children.join('\n')}
    </div>
  );
}`;
}
