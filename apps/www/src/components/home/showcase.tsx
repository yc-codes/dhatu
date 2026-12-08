import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { InstallCommand } from '@/components/install-command';
import type { Palette } from '@/lib/presets';
import BookingsWorkspaceDemo from '@/registry/dhatu/examples/bookings-workspace-demo';
import { typography } from '@/registry/dhatu/lib/foundations';
import { buttonVariants } from '@/registry/dhatu/ui/button';
import separator from '../../../public/r/separator.json';
import { HomeFaq } from './faq';
import { Foundations } from './foundations';
import { Gallery } from './gallery';
import { PaletteSpecimen } from './palette-specimen';

const sectionTitle = 'text-balance font-serif text-[clamp(2.4rem,5vw,4rem)] leading-[1.04] tracking-tight';
const body = `${typography.body} max-w-md text-pretty text-muted-foreground`;
const textLink =
  'inline-flex w-fit items-center gap-2 rounded-sm font-medium underline decoration-border underline-offset-4 hover:decoration-current focus-visible:outline-2 focus-visible:outline-ring';
export function HomeShowcase({ palettes }: { palettes: Palette[] }) {
  return (
    <main className="mx-auto w-full max-w-[100rem] min-w-0 px-4 pb-10 sm:px-8 lg:px-12">
      <div className="grid items-center gap-section-gap py-7 sm:py-9 lg:grid-cols-[1.08fr_1fr] lg:gap-10">
        <header className="grid min-w-0 justify-items-start gap-5">
          <p className="font-mono text-xs tracking-wide text-muted-foreground">Dhatu / React component library</p>
          <h1 className="text-balance text-[clamp(3rem,6.6vw,6.15rem)] font-semibold leading-[0.98] tracking-[-0.055em]">
            Interface elements <span className="font-serif font-normal italic text-primary">you own.</span>
          </h1>
          <p className={body}>
            An open-source design system for React. Install accessible components from a shadcn-compatible registry,
            then shape the source to fit your application.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <Link href="/docs" className={buttonVariants({ size: 'lg' })}>
              Read the docs <ArrowRight />
            </Link>
            <Link href="/docs/installation" className={buttonVariants({ variant: 'ghost', intent: 'neutral' })}>
              Set up the registry <ArrowUpRight />
            </Link>
          </div>
          <InstallCommand className="max-w-md" command="shadcn@latest add @dhatu/button" terminal />
        </header>
        <PaletteSpecimen palettes={palettes} />
      </div>

      <Gallery />
      <section className="border-t border-border py-8">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mb-2 font-mono text-xs text-muted-foreground">Reference workspace</p>
            <h2 className={sectionTitle}>A day in the studio.</h2>
          </div>
          <Link className={textLink} href="/workspace">
            Explore the workspace <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="grid overflow-hidden rounded-xl border border-border bg-muted lg:grid-cols-[minmax(13rem,0.28fr)_1fr]">
          <aside className="flex flex-col justify-between gap-6 bg-primary p-page-gutter text-primary-foreground">
            <div>
              <p className="font-serif text-3xl">Studio calendar</p>
              <p className="mt-3 max-w-sm text-sm">
                Edit a guest’s booking in the preview, or open a workspace view to explore the schedule.
              </p>
            </div>
            <nav aria-label="Workspace views" className="grid">
              {[
                ['bookings', 'Bookings'],
                ['agenda', 'Daily agenda'],
                ['services', 'Service breakdown'],
              ].map(([path, label]) => (
                <Link
                  key={path}
                  href={`/workspace/${path}`}
                  className="flex items-center justify-between border-t border-current/30 py-3 text-sm hover:underline focus-visible:outline-2 focus-visible:outline-ring"
                >
                  {label}
                  <ArrowUpRight size={16} />
                </Link>
              ))}
            </nav>
          </aside>
          <div className="min-w-0 p-2 sm:p-page-gutter">
            <BookingsWorkspaceDemo />
          </div>
        </div>
      </section>
      <Foundations />
      <section className="grid gap-5 border-t border-border py-8 lg:grid-cols-2">
        <div className="grid content-center justify-items-start gap-4">
          <p className="font-mono text-xs text-muted-foreground">The shadcn registry</p>
          <h2 className={sectionTitle}>From CLI to source.</h2>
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
      <section className="mt-12 grid items-center gap-section-gap rounded-xl bg-muted px-page-gutter py-9 sm:p-10 lg:grid-cols-2 lg:gap-10">
        <div className="grid justify-items-start gap-4">
          <h2 className={sectionTitle}>Take the source.</h2>
          <p className={body}>
            Register the Dhatu namespace once. The shadcn CLI copies a component or an entire workspace block into your
            project with its dependencies.
          </p>
          <Link href="/docs/installation" className={buttonVariants({ size: 'lg' })}>
            Installation guide <ArrowRight />
          </Link>
        </div>
        <div className="grid min-w-0 gap-form-gap">
          <InstallCommand command="shadcn@latest add @dhatu/bookings-workspace" terminal />
          <div className="flex flex-wrap gap-5 text-sm">
            <Link href="/docs/agents" className={textLink}>
              Guide for agents
            </Link>
            <Link href="/llms.txt" className={textLink}>
              llms.txt
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
