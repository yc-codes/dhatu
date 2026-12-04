'use client';

import { useState } from 'react';
import { Button } from '@/registry/dhatu/ui/button';

export default function ButtonLoading() {
  const [loading, setLoading] = useState(false);

  function save() {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button loading={loading} onClick={save}>
        Save changes
      </Button>
      <Button variant="outline" intent="neutral" loading>
        Always loading
      </Button>
      <Button disabled>Disabled</Button>
    </div>
  );
}
