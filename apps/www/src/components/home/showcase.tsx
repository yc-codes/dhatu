import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { InstallCommand } from '@/components/install-command';
import type { Palette } from '@/lib/presets';
import { typeScale } from '@/registry/dhatu/lib/foundations';
import { buttonVariants } from '@/registry/dhatu/ui/button';
import separator from '../../../public/r/separator.json';
import { HomeFaq } from './faq';
import { Foundations } from './foundations';
import { Gallery } from './gallery';
import { PaletteSpecimen } from './palette-specimen';
import { body, sectionTitle, textLink } from './styles';
import { WorkspaceShowcase } from './workspace-showcase';

export function HomeShowcase({ palettes }: { palettes: Palette[] }) {
  return (
    <main className="mx-auto w-full max-w-screen-2xl min-w-0 px-4 pb-10 sm:px-8 lg:px-12">
      <div className="grid items-end gap-6 py-7 sm:py-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.9fr)] lg:gap-12 lg:py-12">
        <header className="grid min-w-0 justify-items-start gap-4">
          <p className={`${typeScale.caption} font-mono text-muted-foreground`}>
            Base UI · Tailwind v4 · shadcn registry
          </p>
          <h1 className="max-w-[21ch] text-balance font-serif text-4xl leading-[1.04] tracking-tight sm:text-5xl lg:text-[3.5rem]">
            Foundational React components you own.
          </h1>
          <p className={`${typeScale.body} max-w-lg text-pretty text-muted-foreground`}>
            Install accessible components directly into your project. Change their source, colours and motion to fit
            your product.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <Link href="#components" className={buttonVariants()}>
              Browse components <ArrowRight className="max-[22rem]:hidden" />
            </Link>
            <Link href="/docs/installation" className={buttonVariants({ variant: 'outline', intent: 'neutral' })}>
              Installation
            </Link>
          </div>
        </header>
        <PaletteSpecimen palettes={palettes} />
      </div>

      <WorkspaceShowcase />
      <Gallery />
      <Foundations />
      <section className="grid gap-5 border-t border-border py-8 lg:grid-cols-2">
        <div className="grid content-center justify-items-start gap-4">
          <h2 className={sectionTitle}>Install a component</h2>
          <p className={body}>
            Register the Dhatu namespace, then add a separator. The CLI writes the React file into your components
            directory and installs Base UI.
          </p>
          <InstallCommand command="shadcn@latest add @dhatu/separator" terminal />
          <div className="flex flex-wrap gap-3">
            {['border', 'primary', 'muted', 'ring'].map((token) => (
              <span className="inline-flex items-center gap-1.5 font-mono text-xs" key={token}>
                <span
                  className="size-4 rounded-sm border border-border"
                  style={{ backgroundColor: `var(--${token})` }}
                />
                --{token}
              </span>
            ))}
          </div>
          <Link href="/docs/theming" className={textLink}>
            Explore theme tokens <ArrowUpRight size={14} />
          </Link>
        </div>
        <figure className="min-w-0 rounded-xl border border-border bg-muted">
          <figcaption className="border-b border-border px-5 py-3 font-mono text-xs">
            components/ui/separator.tsx
          </figcaption>
          <pre className="overflow-x-auto rounded-xl p-5 text-xs leading-relaxed focus-visible:outline-2 focus-visible:outline-ring">
            <code>{separator.files[0].content.trim()}</code>
          </pre>
        </figure>
      </section>
      <HomeFaq />
    </main>
  );
}
