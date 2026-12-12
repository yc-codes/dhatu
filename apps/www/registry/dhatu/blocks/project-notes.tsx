'use client';

import { Plus } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { typography } from '@/registry/dhatu/lib/foundations';
import { Avatar, AvatarFallback } from '@/registry/dhatu/ui/avatar';
import { Button } from '@/registry/dhatu/ui/button';
import { Card } from '@/registry/dhatu/ui/card';
import { Textarea } from '@/registry/dhatu/ui/textarea';

export default function ProjectNotes() {
  const [note, setNote] = useState('The new proofs are ready for review.');
  const [comments, setComments] = useState<string[]>([]);
  return (
    <Card data-slot="project-notes" className={cn(typography.bodySmall, 'grid min-w-0 grid-cols-1 gap-4 p-5')}>
      <h2 className={cn(typography.body, 'font-semibold')}>Project notes</h2>
      <div className="flex items-center gap-2">
        <Avatar aria-hidden="true" size="sm">
          <AvatarFallback>YC</AvatarFallback>
        </Avatar>
        Yash Chauhan
      </div>
      {comments.map((comment, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: entries are appended in order
        <p key={i} className="wrap-anywhere rounded-md bg-muted p-3">
          {comment}
        </p>
      ))}
      <Textarea
        value={note}
        aria-label="Project note"
        onChange={(event) => setNote(event.target.value)}
        placeholder="Write a note…"
      />
      <Button
        className="justify-self-end"
        size="sm"
        disabled={!note.trim()}
        onClick={() => {
          setComments([...comments, note.trim()]);
          setNote('');
        }}
      >
        <Plus /> Add note
      </Button>
    </Card>
  );
}
