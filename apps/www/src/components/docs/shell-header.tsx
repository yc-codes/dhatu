'use client';

import { usePathname } from 'fumadocs-core/framework';
import Link from 'fumadocs-core/link';
import { resolveLinkItems } from 'fumadocs-ui/layouts/shared';
import { FullSearchTrigger, SearchTrigger } from 'fumadocs-ui/layouts/shared/slots/search-trigger';
import { ThemeSwitch } from 'fumadocs-ui/layouts/shared/slots/theme-switch';
import { Menu as MenuIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { ThemeCustomizer } from '@/components/theme-customizer';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';
import { Button } from '@/registry/dhatu/ui/button';
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@/registry/dhatu/ui/menu';

interface Props {
  links: { text: string; url: string; section: string }[];
  githubUrl: string;
  drawerItem?: ReactNode;
}

export function ShellHeader({ links, githubUrl, drawerItem }: Props) {
  const github = resolveLinkItems({ githubUrl }).find((link) => link.type === 'icon');
  const pathname = usePathname();
  const active = links.findLast(({ section }) => pathname === section || pathname.startsWith(`${section}/`));
  const navLinks = links.map((link) => (
    <Link
      key={link.url}
      href={link.url}
      aria-current={active === link ? 'location' : undefined}
      className="rounded-md px-2 py-2 whitespace-nowrap text-muted-foreground hover:text-foreground aria-[current]:text-foreground"
    >
      {link.text}
    </Link>
  ));
  return (
    <header id="nd-nav" className="sticky top-0 z-40 bg-background">
      <nav
        aria-label="Main navigation"
        className={cn(
          typeScale.bodySmall,
          'mx-auto flex h-14 max-w-[1400px] items-center gap-2 px-4 sm:gap-5 lg:gap-7',
        )}
      >
        <Link href="/" aria-label="Dhatu home" className="shell-brand grid size-9 shrink-0 place-items-center">
          <span lang="sa" className="dhatu-stamp">
            धातु
          </span>
        </Link>
        <div className="hidden items-center gap-1 lg:flex xl:gap-2">{navLinks}</div>
        <div className="ms-auto flex items-center gap-0.5 sm:gap-1.5">
          <FullSearchTrigger className="me-2 hidden h-8 w-48 rounded-[0.5rem] border-0 bg-muted px-2.5 xl:inline-flex [&_kbd]:rounded" />
          <SearchTrigger className="size-8 xl:hidden" />
          {pathname !== '/create' && !pathname.startsWith('/workspace') && <ThemeCustomizer />}
          <ThemeSwitch className="size-8 justify-center border-0 hover:bg-muted" />
          <a
            href={githubUrl}
            aria-label="Dhatu on GitHub"
            className="inline-flex size-8 items-center justify-center [&_svg]:size-4 text-muted-foreground hover:text-foreground"
          >
            {github?.icon}
          </a>
          <div className="lg:hidden">
            <Menu>
              <MenuTrigger
                render={
                  <Button
                    size="sm"
                    variant="ghost"
                    intent="neutral"
                    className="size-8 p-0"
                    aria-label="Open navigation"
                  >
                    <MenuIcon />
                  </Button>
                }
              />
              <MenuPopup align="end" className="min-w-48">
                {links.map((link) => (
                  <MenuItem
                    key={link.url}
                    render={<Link href={link.url} />}
                    aria-current={link === active ? 'location' : undefined}
                    className="aria-[current]:bg-muted"
                  >
                    {link.text}
                  </MenuItem>
                ))}
                {drawerItem}
              </MenuPopup>
            </Menu>
          </div>
        </div>
      </nav>
    </header>
  );
}
