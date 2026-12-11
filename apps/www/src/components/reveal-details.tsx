'use client';

import { type ComponentProps, useEffect, useRef } from 'react';

/**
 * A `<details>` that opens when the page is sent to an anchor inside it, by the table of contents,
 * a link, or the address bar. A closed `<details>` has nothing to scroll to.
 */
export function RevealDetails(props: ComponentProps<'details'>) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    function reveal(hash: string, scroll: boolean) {
      const details = ref.current;
      const id = decodeURIComponent(hash.slice(1));
      const target = id ? document.getElementById(id) : null;
      if (!details || !target || details.open || !details.contains(target) || target.closest('summary')) return;
      details.open = true;
      if (scroll) target.scrollIntoView();
    }
    // Open before the browser follows a link, so that it scrolls to the target itself.
    function onClick(event: MouseEvent) {
      const link = event.target instanceof Element ? event.target.closest('a') : null;
      if (link && link.pathname === window.location.pathname && link.hash) reveal(link.hash, false);
    }
    const onHashChange = () => reveal(window.location.hash, true);

    onHashChange();
    document.addEventListener('click', onClick, true);
    window.addEventListener('hashchange', onHashChange);
    return () => {
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, []);

  return <details ref={ref} {...props} />;
}
