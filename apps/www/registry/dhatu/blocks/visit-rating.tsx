'use client';

import { Check } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { typography } from '@/registry/dhatu/lib/foundations';
import { Badge } from '@/registry/dhatu/ui/badge';
import { Button } from '@/registry/dhatu/ui/button';
import { Card } from '@/registry/dhatu/ui/card';
import { Rating } from '@/registry/dhatu/ui/rating';

const row = 'flex flex-wrap items-center justify-between gap-2';
export default function VisitRating() {
  const [score, setScore] = useState(4);
  const [sent, setSent] = useState(false);
  return (
    <Card data-slot="visit-rating" className={cn(typography.bodySmall, 'grid min-w-0 grid-cols-1 gap-4 p-5')}>
      <h2 className={cn(typography.body, 'font-semibold')}>How was your visit?</h2>
      {sent ? (
        <div className={row}>
          <Badge intent="success">
            <Check />
            Rated {score}/5
          </Badge>
          <Button variant="outline" size="sm" onClick={() => setSent(false)}>
            Edit
          </Button>
        </div>
      ) : (
        <>
          <Rating
            labels={['Poor', 'Fair', 'Good', 'Very good', 'Excellent']}
            value={score}
            onValueChange={setScore}
            aria-label="Visit rating"
          />
          <Button disabled={!score} onClick={() => setSent(true)}>
            Save rating
          </Button>
        </>
      )}
    </Card>
  );
}
