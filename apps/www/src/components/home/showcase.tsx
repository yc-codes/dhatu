import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { InstallCommand } from '@/components/install-command';
import { typeScale } from '@/registry/dhatu/lib/foundations';
import { buttonVariants } from '@/registry/dhatu/ui/button';
import separator from '../../../public/r/separator.json';
import { HomeFaq } from './faq';
import { Foundations } from './foundations';
import { Gallery } from './gallery';
import { PaletteSpecimen } from './palette-specimen';
import { body, panel, section, sectionTitle, textLink } from './styles';
import { WorkspaceShowcase } from './workspace-showcase';

export function HomeShowcase() {
  return (
    <main className="mx-auto w-full max-w-7xl min-w-0 px-4 pb-16 sm:px-8">
      <section
        aria-labelledby="hero-title"
        className="grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.12fr_1fr] lg:gap-16 lg:py-24"
      >
        <header className="grid min-w-0 justify-items-start gap-6">
          <span lang="sa" className="font-serif text-3xl text-primary">
            धातु
          </span>
          <h1
            id="hero-title"
            className="max-w-[13ch] text-balance font-serif text-[clamp(3rem,5.6vw,5.25rem)] leading-none tracking-tight"
          >
            React components for you and your agents.
          </h1>
          <p className={`${typeScale.body} max-w-sm text-pretty text-muted-foreground`}>
            Add accessible components to your project, then shape their colours, motion and code.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link href="#components" className={buttonVariants()}>
              Browse components <ArrowRight aria-hidden="true" />
            </Link>
            <Link href="/docs/installation" className={textLink}>
              Installation
            </Link>
          </div>
          <p className={`${typeScale.caption} font-mono text-muted-foreground`}>
            Base UI · Tailwind v4 · shadcn registry
          </p>
        </header>
        <PaletteSpecimen />
      </section>

      <WorkspaceShowcase />
      <Gallery />
      <Foundations />
      <section className={`${section} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
        <div className="grid content-center justify-items-start gap-5">
          <h2 className={sectionTitle}>Install a component</h2>
          <p className={body}>
            Register the Dhatu namespace, then add a separator. The CLI writes the React file into your components
            directory and installs Base UI.
          </p>
          <InstallCommand command="shadcn@latest add @dhatu/separator" terminal />
          <Link href="/docs/theming" className={textLink}>
            Explore theme tokens <ArrowUpRight size={14} />
          </Link>
        </div>
        <figure className={panel}>
          <figcaption className={`${typeScale.caption} px-6 pt-5 font-mono text-muted-foreground`}>
            components/ui/separator.tsx
          </figcaption>
          <pre
            className={`${typeScale.caption} overflow-x-auto rounded-(--shell-radius) p-6 leading-relaxed focus-visible:outline-2 focus-visible:outline-ring`}
          >
            <code>{separator.files[0].content.trim()}</code>
          </pre>
        </figure>
      </section>
      <HomeFaq />
    </main>
  );
}
