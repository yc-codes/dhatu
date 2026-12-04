import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { appDescription } from '@/lib/shared';
import { Button, buttonVariants } from '@/registry/dhatu/ui/button';

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center gap-10 px-6 py-20">
      <div className="flex flex-col gap-4">
        <p className="text-sm font-medium text-primary">धातु · root, element</p>
        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          The roots every interface is built from.
        </h1>
        <p className="max-w-xl text-lg text-muted-foreground">
          {appDescription} Open source, copied into your project as code you own, and installed with the shadcn CLI.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link href="/docs" className={buttonVariants({ size: 'lg' })}>
          Get started
          <ArrowRight />
        </Link>
        <Link
          href="/docs/components/button"
          className={buttonVariants({ variant: 'outline', intent: 'neutral', size: 'lg' })}
        >
          Browse components
        </Link>
        <Link href="/create" className={buttonVariants({ variant: 'ghost', size: 'lg' })}>
          Create a theme
        </Link>
      </div>

      <div className="flex flex-col gap-4 rounded-xl border bg-card p-6">
        <p className="text-sm text-muted-foreground">One component, two independent axes: variant and intent.</p>
        <div className="flex flex-wrap gap-3">
          <Button>Solid</Button>
          <Button variant="soft">Soft</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button intent="neutral">Neutral</Button>
          <Button variant="soft" intent="destructive">
            Destructive
          </Button>
          <Button variant="soft" intent="success">
            Success
          </Button>
          <Button loading>Saving</Button>
        </div>
      </div>
    </main>
  );
}
