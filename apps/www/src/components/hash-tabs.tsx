'use client';

import { useEffect, useState } from 'react';
import { Tabs, type TabsProps } from '@/registry/dhatu/ui/tabs';

/** Tabs that also open the tab named by the address bar's hash, on arrival and when it changes. */
export function HashTabs({
  ids,
  ...props
}: Omit<TabsProps, 'value' | 'defaultValue' | 'onValueChange'> & { ids: string[] }) {
  const [value, setValue] = useState(ids[0]);

  useEffect(() => {
    function sync() {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (ids.includes(id)) setValue(id);
    }
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, [ids]);

  return <Tabs {...props} value={value} onValueChange={(next) => setValue(String(next))} />;
}
