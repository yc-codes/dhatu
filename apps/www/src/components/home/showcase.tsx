import Link from 'fumadocs-core/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { InstallCommand } from '@/components/install-command';
import type { Palette } from '@/lib/presets';
import { typeScale } from '@/registry/dhatu/lib/foundations';
import { buttonVariants } from '@/registry/dhatu/ui/button';
import { HomeFaq } from './faq';
import { Foundations } from './foundations';
import { Gallery } from './gallery';
import { PaletteSpecimen } from './palette-specimen';
import { body, sectionTitle, textLink } from './styles';
import { WorkspaceShowcase } from './workspace-showcase';

/** `separatorSource` is the separator's registry file, read at build time so the JSON stays out of the bundle. */
export function HomeShowcase({ palettes, separatorSource }: { palettes: Palette[]; separatorSource: string }) {
  return (
    <main className="mx-auto w-full max-w-screen-2xl min-w-0 px-4 pb-10 sm:px-8 lg:px-12">
      <section aria-labelledby="hero-title">
        <div className="mx-auto grid max-w-6xl items-center gap-9 px-2 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.12fr_1fr] lg:gap-16 lg:py-24">
          <header className="grid min-w-0 justify-items-start gap-5">
            <span lang="sa" className="font-serif text-3xl text-primary">
              धातु
            </span>
            <h1
              id="hero-title"
              className="max-w-[13ch] text-balance font-serif text-[clamp(3.25rem,6.2vw,6rem)] leading-[0.99] tracking-tight"
            >
              React components for you and your agents.
            </h1>
            <p className={`${typeScale.body} max-w-sm text-pretty text-muted-foreground`}>
              Add accessible components to your project, then shape their colours, motion and code.
            </p>
            <Link href="#components" className={buttonVariants()}>
              Browse components <ArrowRight aria-hidden="true" />
            </Link>
          </header>
          <PaletteSpecimen palettes={palettes} />
        </div>
      </section>
      <div
        className={`${typeScale.caption} flex flex-wrap items-center justify-between gap-3 px-2 py-4 font-mono text-muted-foreground sm:px-6`}
      >
        <span>Base UI · Tailwind v4 · shadcn registry</span>
        <Link href="/docs/installation" className={textLink}>
          Installation <ArrowRight size={14} aria-hidden="true" />
        </Link>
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
            <code>{separatorSource}</code>
          </pre>
        </figure>
      </section>
      <HomeFaq />
    </main>
  );
}
