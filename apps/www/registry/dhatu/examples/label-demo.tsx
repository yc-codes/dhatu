'use client';
import { useId } from 'react';
import { Input } from '@/registry/dhatu/ui/input';
import { Label } from '@/registry/dhatu/ui/label';

export default function LabelDemo() {
  const id = useId();
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>Display name</Label>
      <Input id={id} placeholder="Alex" />
    </div>
  );
}
