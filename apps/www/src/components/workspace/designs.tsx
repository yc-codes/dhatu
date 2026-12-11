'use client';

import Link from 'fumadocs-core/link';
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  Heart,
  Mail,
  MessageCircle,
  Plus,
  Share2,
  TrendingUp,
} from 'lucide-react';
import { type ReactNode, useContext, useMemo, useState } from 'react';
import { forms, makePrint } from '@/components/home/print';
import { PreviewPalette, useSitePalette } from '@/components/site-palette';
import { cn } from '@/lib/utils';
import { typography } from '@/registry/dhatu/lib/foundations';
import { Badge } from '@/registry/dhatu/ui/badge';
import { Button, buttonVariants } from '@/registry/dhatu/ui/button';
import { Calendar } from '@/registry/dhatu/ui/calendar';
import { Card } from '@/registry/dhatu/ui/card';
import { Checkbox } from '@/registry/dhatu/ui/checkbox';
import { Input } from '@/registry/dhatu/ui/input';
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/registry/dhatu/ui/number-field';
import { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue } from '@/registry/dhatu/ui/progress';
import { Rating } from '@/registry/dhatu/ui/rating';
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderLabel,
  SliderThumb,
  SliderTrack,
  SliderValue,
} from '@/registry/dhatu/ui/slider';
import { Switch } from '@/registry/dhatu/ui/switch';
import { Textarea } from '@/registry/dhatu/ui/textarea';
import { ToggleGroup, ToggleItem } from '@/registry/dhatu/ui/toggle-group';
import { CURRENT_USER } from './data';
import { Person } from './parts';
import { useStudio } from './studio';

const quiet = cn(typography.bodySmall, 'text-muted-foreground');
const row = 'flex flex-wrap items-center justify-between gap-2';
const small = { variant: 'ghost', intent: 'neutral', size: 'sm', className: 'size-8 p-0' } as const;
export function Sample({ title, action, children }: { title: string; action?: ReactNode; children: ReactNode }) {
  return (
    <Card className={cn(typography.bodySmall, 'grid min-w-0 grid-cols-1 gap-4 p-5')}>
      <div className={row}>
        <h2 className={cn(typography.body, 'font-semibold')}>{title}</h2>
        {action}
      </div>
      {children}
    </Card>
  );
}

const sales = {
  '7D': [18, 34, 28, 37, 55, 48, 72],
  '30D': [
    14, 20, 19, 30, 25, 33, 42, 30, 32, 26, 37, 50, 49, 56, 39, 46, 41, 46, 71, 68, 58, 61, 53, 62, 57, 72, 84, 78, 81,
    94,
  ],
  '1Y': [36, 55, 38, 46, 51, 63, 51, 64, 72, 80, 65, 92],
};
export function Revenue() {
  const [range, setRange] = useState<keyof typeof sales>('30D');
  const values = sales[range];
  const points = values.map((value, i) => `${(i * 300) / (values.length - 1)},${100 - value}`).join(' ');
  return (
    <Sample
      title="Revenue"
      action={
        <ToggleGroup
          variant="ghost"
          size="sm"
          aria-label="Revenue period"
          value={[range]}
          onValueChange={(next) => next[0] && setRange(next[0])}
        >
          {Object.keys(sales).map((label) => (
            <ToggleItem key={label} value={label}>
              {label}
            </ToggleItem>
          ))}
        </ToggleGroup>
      }
    >
      <div className="flex flex-wrap items-center gap-3">
        <strong className={cn(typography.pageTitle, 'tabular-nums')}>
          £{{ '7D': '2,640', '30D': '12,480', '1Y': '136,250' }[range]}
        </strong>
        <Badge intent="success">
          <TrendingUp />+{{ '7D': '8.1', '30D': '12.6', '1Y': '24.5' }[range]}%
        </Badge>
      </div>
      <svg viewBox="0 0 300 104" className="w-full text-primary" aria-hidden="true">
        {[15, 55, 95].map((y) => (
          <path key={y} d={`M0 ${y}H300`} stroke="var(--border)" strokeDasharray="3 4" />
        ))}
        <polygon points={`0,104 ${points} 300,104`} fill="currentColor" opacity=".1" />
        <polyline points={points} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      </svg>
      <span className={quiet}>
        Compared with the previous {range === '7D' ? 'week' : range === '30D' ? '30 days' : 'year'}
      </span>
    </Sample>
  );
}

export function Editions() {
  const site = useSitePalette();
  const palette = useContext(PreviewPalette) ?? site.palette;
  const [index, setIndex] = useState(0);
  const [liked, setLiked] = useState<string[]>([]);
  const title = forms[index];
  const saved = liked.includes(title);
  const src = useMemo(() => makePrint(title, 8, palette, false), [title, palette]);
  return (
    <Card className="overflow-hidden">
      {/* biome-ignore lint/performance/noImgElement: generated SVG doubles as the downloadable print. */}
      <img src={src} width="760" height="400" className="block w-full" alt={`${title} art print`} />
      <div className="grid gap-4 p-5">
        <div className={row}>
          <div>
            <h2 className={typography.sectionTitle}>{title}</h2>
            <p className={quiet}>
              Print {index + 1} of {forms.length} · Dhatu Editions
            </p>
          </div>
          <div className="flex gap-1">
            <Button
              {...small}
              aria-label="Previous print"
              onClick={() => setIndex((index + forms.length - 1) % forms.length)}
            >
              <ChevronLeft />
            </Button>
            <Button {...small} aria-label="Next print" onClick={() => setIndex((index + 1) % forms.length)}>
              <ChevronRight />
            </Button>
          </div>
        </div>
        <div className="flex gap-2">
          <a
            className={cn(buttonVariants({ size: 'sm' }), 'flex-1')}
            href={src}
            download={`${title}.svg`}
            data-astro-reload
          >
            <Download /> Download SVG
          </a>
          <Button
            size="sm"
            variant="outline"
            intent="neutral"
            aria-pressed={saved}
            aria-label="Favourite print"
            onClick={() => setLiked(saved ? liked.filter((item) => item !== title) : [...liked, title])}
          >
            <Heart fill={saved ? 'currentColor' : 'none'} />
          </Button>
        </div>
      </div>
    </Card>
  );
}

export function Checklist() {
  const tasks = ['Choose a cover', 'Review typography', 'Check colour contrast', 'Publish the collection'];
  const [done, setDone] = useState(tasks.slice(0, 2));
  return (
    <Sample
      title="Launch checklist"
      action={
        <Badge intent={done.length === tasks.length ? 'success' : 'neutral'}>
          {done.length} / {tasks.length}
        </Badge>
      }
    >
      <Progress value={(done.length * 100) / tasks.length}>
        <ProgressLabel className="sr-only">Launch progress</ProgressLabel>
        <ProgressTrack>
          <ProgressIndicator />
        </ProgressTrack>
      </Progress>
      {tasks.map((task) => (
        <label key={task} className="flex cursor-pointer items-center gap-3">
          <Checkbox
            checked={done.includes(task)}
            onCheckedChange={(value) => setDone(value ? [...done, task] : done.filter((item) => item !== task))}
          />
          <span className={cn(done.includes(task) && 'text-muted-foreground line-through')}>{task}</span>
        </label>
      ))}
    </Sample>
  );
}

export function Team() {
  const { members } = useStudio();
  const [search, setSearch] = useState('');
  const matches = members.filter((member) => member.name.toLowerCase().includes(search.trim().toLowerCase()));
  return (
    <Sample
      title="Studio team"
      action={
        <Link className={buttonVariants({ size: 'sm', variant: 'outline', intent: 'neutral' })} href="/workspace/team">
          Manage <ArrowUpRight />
        </Link>
      }
    >
      <Input
        type="search"
        placeholder="Find a teammate…"
        aria-label="Find a teammate"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />
      {matches.slice(0, 4).map((member) => (
        <div key={member.id} className="flex items-center gap-3">
          <Person name={member.name} size="md" />
          <span className={cn(typography.label, 'min-w-0 truncate')}>{member.name}</span>
          <span className={cn(quiet, 'ms-auto')}>{member.role}</span>
        </div>
      ))}
      {!matches.length && <p role="status">No teammates found.</p>}
    </Sample>
  );
}

export function Booking() {
  const [date, setDate] = useState<Date>();
  const [time, setTime] = useState('10:30');
  return (
    <Sample title="Design review" action={<Badge>30 min</Badge>}>
      <div className="flex justify-center">
        <Calendar mode="single" size="sm" aria-label="Review date" selected={date} onSelect={setDate} />
      </div>
      <ToggleGroup
        size="sm"
        className="grid grid-cols-3"
        aria-label="Start time"
        value={[time]}
        onValueChange={(v) => v[0] && setTime(v[0])}
      >
        {['10:30', '13:00', '15:30'].map((t) => (
          <ToggleItem key={t} value={t}>
            {t}
          </ToggleItem>
        ))}
      </ToggleGroup>
      <p className={quiet} role="status">
        {date ? `${date.toLocaleDateString('en-GB', { dateStyle: 'long' })} at ${time}` : 'Choose a date and time.'}
      </p>
    </Sample>
  );
}

export function Alerts() {
  return (
    <Sample title="Notifications">
      {(
        [
          [Mail, 'Weekly digest'],
          [MessageCircle, 'New comments'],
          [Share2, 'Shared files'],
        ] as const
      ).map(([Icon, title], i) => (
        <label key={title} className="flex items-center gap-3">
          <Icon className="size-4 text-muted-foreground" />
          {title}
          <Switch className="ms-auto" defaultChecked={i !== 1} />
        </label>
      ))}
    </Sample>
  );
}

export function Plan() {
  const [annual, setAnnual] = useState(true);
  const [seats, setSeats] = useState(4);
  return (
    <Sample title="Team plan" action={<Badge intent="primary">Pro</Badge>}>
      <div>
        <strong className={typography.pageTitle}>£{seats * (annual ? 96 : 10)}</strong>
        <span className={quiet}> / {annual ? 'year' : 'month'}</span>
      </div>
      <div className={row}>
        Seats
        <NumberField value={seats} onValueChange={(value) => value && setSeats(value)} min={1} max={20}>
          <NumberFieldGroup>
            <NumberFieldDecrement aria-label="Remove seat" />
            <NumberFieldInput className="w-12" aria-label="Seats" />
            <NumberFieldIncrement aria-label="Add seat" />
          </NumberFieldGroup>
        </NumberField>
      </div>
      <label className={row}>
        Annual billing · Save 20%
        <Switch checked={annual} onCheckedChange={setAnnual} />
      </label>
    </Sample>
  );
}

export function TypeSample() {
  const [size, setSize] = useState(48);
  return (
    <Sample title="Type specimen">
      <div
        className="break-words rounded-lg bg-primary p-4 leading-tight text-primary-foreground"
        style={{ fontSize: size }}
      >
        Aa 0123
      </div>
      <Slider min={20} max={76} value={size} onValueChange={setSize}>
        <SliderLabel>Font size</SliderLabel>
        <SliderValue>{() => `${size}px`}</SliderValue>
        <SliderControl>
          <SliderTrack>
            <SliderIndicator />
            <SliderThumb />
          </SliderTrack>
        </SliderControl>
      </Slider>
    </Sample>
  );
}

export function Review() {
  const [score, setScore] = useState(4);
  const [sent, setSent] = useState(false);
  return (
    <Sample title="How was your visit?">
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
    </Sample>
  );
}

export function Notes() {
  const [note, setNote] = useState('The new proofs are ready for review.');
  const [comments, setComments] = useState<string[]>([]);
  return (
    <Sample title="Project notes">
      <div className="flex items-center gap-2">
        <Person name={CURRENT_USER} />
        {CURRENT_USER}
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
    </Sample>
  );
}

export function Storage() {
  const [cleared, setCleared] = useState(false);
  return (
    <Sample title="Cloud storage">
      <Progress value={cleared ? 45 : 78}>
        <ProgressLabel>{cleared ? 45 : 78} GB of 100 GB</ProgressLabel>
        <ProgressValue />
        <ProgressTrack>
          <ProgressIndicator />
        </ProgressTrack>
      </Progress>
      <div className={row}>
        <span className={quiet}>{cleared ? '33 GB freed' : '33 GB in trash'}</span>
        <Button variant="outline" size="sm" onClick={() => setCleared(!cleared)}>
          {cleared ? 'Undo' : 'Clear trash'}
        </Button>
      </div>
    </Sample>
  );
}

export function Ticket() {
  const [going, setGoing] = useState(false);
  return (
    <Card className="overflow-hidden">
      <div className="relative isolate overflow-hidden bg-primary px-5 py-6 text-primary-foreground">
        <svg
          aria-hidden="true"
          className="absolute -end-12 -top-12 -z-10 size-60 opacity-40"
          viewBox="0 0 200 200"
          fill="none"
          stroke="currentColor"
        >
          {Array.from({ length: 26 }, (_, i) => i * 7).map((angle) => (
            <ellipse key={angle} cx="100" cy="100" rx="94" ry="38" transform={`rotate(${angle} 100 100)`} />
          ))}
        </svg>
        <p className={typography.label}>Open studio · 04</p>
        <h2 className={cn(typography.pageTitle, 'mt-8')}>Type & form</h2>
      </div>
      <div className={cn(row, 'border-t border-dashed border-border p-5')}>
        <div className={typography.label}>
          16 Jan · 18:00<p className={quiet}>Bengaluru</p>
        </div>
        <Button size="sm" variant={going ? 'soft' : 'outline'} aria-pressed={going} onClick={() => setGoing(!going)}>
          {going ? (
            <>
              <Check /> Going
            </>
          ) : (
            'RSVP'
          )}
        </Button>
      </div>
    </Card>
  );
}
