'use client';

import { Button } from '@/registry/dhatu/ui/button';
import { Input } from '@/registry/dhatu/ui/input';

export default function InputButton() {
  return (
    <form className="flex w-full max-w-sm items-center gap-2" onSubmit={(event) => event.preventDefault()}>
      <Input aria-label="Email" type="email" name="email" placeholder="you@company.com" required />
      <Button type="submit">Subscribe</Button>
    </form>
  );
}
