import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowRight,
  ArrowUpRight,
  Bold,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
  CircleCheck,
  CircleDashed,
  CirclePlus,
  Command,
  Copy,
  Ellipsis,
  EyeOff,
  Heart,
  Inbox,
  Info,
  Italic,
  LoaderCircle,
  Minus,
  MousePointer2,
  Paperclip,
  Pencil,
  Plus,
  Search,
  Star,
  TriangleAlert,
  Underline,
  Upload,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';
import { buttonVariants } from '@/registry/dhatu/ui/button';
import { buttonGroupVariants } from '@/registry/dhatu/ui/button-group';
import { chipVariants } from '@/registry/dhatu/ui/chip';
import { inputVariants } from '@/registry/dhatu/ui/input';
import { toggleVariants } from '@/registry/dhatu/ui/toggle';

const panel = 'rounded-md border border-border bg-card text-card-foreground shadow-xs';
const row = cn(panel, 'flex items-center gap-2 px-3 py-2');
const field = cn(inputVariants({ size: 'sm' }), 'flex w-36 items-center justify-between bg-card');
const line = 'block h-1.5 rounded-full bg-foreground/15';
const box = 'grid size-4 place-items-center rounded-sm border border-input bg-card';
const checked = (
  <span className={cn(box, 'border-primary bg-primary text-primary-foreground')}>
    <Check size={13} strokeWidth={3} />
  </span>
);
const active = 'rounded-sm bg-primary px-2 py-1 text-primary-foreground';

function Lines() {
  return (
    <span className="grid gap-2">
      <span className={cn(line, 'w-24')} />
      <span className={cn(line, 'w-16')} />
    </span>
  );
}

function Landscape() {
  return (
    <svg aria-hidden="true" viewBox="0 0 140 65" width="124" fill="var(--accent)">
      <path d="M0 0H140V65H0Z" />
      <circle cx="96" cy="21" r="13" fill="var(--print-sun)" />
      <path d="M0 65V30L15 24L32 32L63 14L120 53L140 39V65Z" fill="var(--primary)" opacity=".45" />
      <path d="M0 65V40L15 47L45 35L77 54L115 26L140 46V65Z" fill="var(--primary)" />
    </svg>
  );
}

/** Non-interactive miniatures. The whole sample is a single link, with no nested controls. */
export function ComponentSpecimen({ slug }: { slug: string }) {
  switch (slug) {
    case 'button':
      return (
        <span className={buttonVariants()}>
          Continue <ArrowRight />
        </span>
      );
    case 'button-group':
      return (
        <span className={cn(buttonGroupVariants(), 'rounded-md bg-card shadow-xs')}>
          {[AlignLeft, AlignCenter, AlignRight].map((Icon) => (
            <span
              key={Icon.displayName}
              className={buttonVariants({ variant: 'outline', intent: 'neutral', size: 'sm' })}
            >
              <Icon />
            </span>
          ))}
        </span>
      );
    case 'toggle':
      return (
        <span className={toggleVariants()} data-pressed="">
          <Heart fill="currentColor" /> Saved
        </span>
      );
    case 'autocomplete':
      return (
        <span className="grid gap-1">
          <span className={cn(field, 'justify-start gap-2')}>
            <Search size={14} />
            Ri<span className="-ms-2 text-muted-foreground">dge</span>
          </span>
          <span className={cn(panel, 'grid p-1')}>
            <span className="rounded-sm bg-accent px-2 py-1">Ridge</span>
            <span className="px-2 py-1">River</span>
          </span>
        </span>
      );
    case 'calendar':
      return (
        <span className={cn(panel, 'grid gap-2 p-3 tabular-nums')}>
          <span className="flex items-center justify-between">
            <ChevronLeft size={12} /> May <ChevronRight size={12} />
          </span>
          <span className="grid grid-cols-7">
            {[11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24].map((day) => (
              <span
                key={day}
                className={cn(
                  'grid size-5 place-items-center',
                  day === 14 && 'rounded-full bg-primary text-primary-foreground',
                )}
              >
                {day}
              </span>
            ))}
          </span>
        </span>
      );
    case 'checkbox':
      return <>{checked}Print on both sides</>;
    case 'checkbox-group':
      return (
        <span className="grid grid-cols-[auto_1fr] items-center gap-2">
          {checked}Foil{checked}Emboss
          <span className={box} /> Varnish
        </span>
      );
    case 'chip':
      return (
        <>
          <span className={chipVariants({ intent: 'primary' })}>
            Ink <X />
          </span>
          <span className={chipVariants()}>
            Paper <X />
          </span>
        </>
      );
    case 'color-picker':
      return (
        <>
          {['bg-primary', 'bg-success', 'bg-warning', 'bg-destructive', 'bg-foreground'].map((color, i) => (
            <span
              key={color}
              className={cn(
                'grid size-5 place-items-center rounded-full',
                color,
                i === 0 && 'text-primary-foreground outline-2 outline-offset-2 outline-primary',
              )}
            >
              {i === 0 && <Check size={13} />}
            </span>
          ))}
        </>
      );
    case 'combobox':
      return (
        <span className={field}>
          A4 paper <ChevronsUpDown size={14} />
        </span>
      );
    case 'field':
      return (
        <span className="grid gap-1.5">
          Title<span className={field}>Ridge</span>
        </span>
      );
    case 'fieldset':
      return (
        <span className={cn(panel, 'grid gap-2 p-3')}>
          <b>Print options</b>
          <span className="flex gap-2">{checked} Add a margin</span>
          <span className="flex gap-2">
            <span className={box} /> Crop marks
          </span>
        </span>
      );
    case 'file-picker':
      return (
        <span className="grid w-36 justify-items-center gap-2 rounded-md border border-dashed border-primary/50 p-4">
          <Upload size={18} className="text-primary" />
          Upload a file
        </span>
      );
    case 'input':
      return <span className={cn(field, 'text-muted-foreground')}>Your name</span>;
    case 'label':
      return (
        <span className={typeScale.label}>
          Email address <span className="text-destructive">*</span>
        </span>
      );
    case 'number-field':
      return (
        <span className={cn(field, 'w-28')}>
          <Minus size={14} /> 24 <Plus size={14} />
        </span>
      );
    case 'password-input':
      return (
        <span className={field}>
          •••••••• <EyeOff size={14} />
        </span>
      );
    case 'radio-group':
      return (
        <span className="grid grid-cols-[auto_1fr] items-center gap-2">
          <span className="size-4 rounded-full border-5 border-primary bg-card" />
          Portrait
          <span className="size-4 rounded-full border border-input bg-card" />
          Landscape
        </span>
      );
    case 'rating':
      return (
        <>
          {[1, 2, 3, 4, 5].map((i) => (
            <Star key={i} size={18} fill={i < 5 ? 'currentColor' : 'none'} className="text-primary" />
          ))}
        </>
      );
    case 'rich-text-editor':
      return (
        <span className={cn(panel, 'grid gap-2 p-3')}>
          <span className="flex gap-3 border-b border-border pb-2">
            <Bold size={14} />
            <Italic size={14} />
            <Underline size={14} />
          </span>
          <Lines />
        </span>
      );
    case 'select':
      return (
        <span className={field}>
          Matte <ChevronDown size={14} />
        </span>
      );
    case 'signature-pad':
      return (
        <span className={cn(panel, 'p-3')}>
          <svg aria-hidden="true" width="120" height="48" viewBox="0 0 120 48" fill="none">
            <path stroke="var(--border)" d="M0 38H120" />
            <path
              stroke="var(--primary)"
              strokeWidth="1.8"
              d="M7 37Q54 -20 40 17T26 34Q76 -18 53 18T52 33Q68 17 62 32T78 24Q72 34 83 30L115 21"
            />
          </svg>
        </span>
      );
    case 'slider':
    case 'progress':
    case 'meter':
      return (
        <span className="h-1.5 w-36 rounded-full bg-border">
          <span className="flex h-full w-3/5 items-center justify-end rounded-full bg-primary">
            {slug === 'slider' && <span className="size-4 rounded-full border-2 border-primary bg-card shadow-sm" />}
          </span>
          {slug === 'meter' && <span className="mt-2 block text-end">60%</span>}
        </span>
      );
    case 'switch':
      return (
        <span className="flex w-10 justify-end rounded-full bg-primary p-0.5">
          <span className="size-5 rounded-full bg-primary-foreground" />
        </span>
      );
    case 'textarea':
      return <span className={cn(panel, 'h-16 w-36 p-2.5 text-muted-foreground')}>Write a note…</span>;
    case 'toggle-group':
      return (
        <span className={cn(row, 'gap-3 py-1')}>
          <span className={active}>Day</span> Week <span>Month</span>
        </span>
      );
    case 'verification-code':
      return (
        <span className="flex gap-1 font-mono">
          {['2', '7', '3', '|'].map((n) => (
            <span key={n} className={cn(panel, 'grid h-9 w-7 place-items-center', n === '|' && 'border-primary')}>
              {n}
            </span>
          ))}
        </span>
      );
    case 'accordion':
      return (
        <span className={cn(panel, 'grid w-36 divide-y divide-border')}>
          {['Details', 'Materials', 'Shipping'].map((title) => (
            <span key={title} className="flex items-center justify-between px-3 py-1.5">
              {title}
              <Plus size={12} />
            </span>
          ))}
        </span>
      );
    case 'avatar':
      return (
        <span className="flex -space-x-1.5">
          {['AB', 'KR', 'SJ'].map((name, i) => (
            <span
              key={name}
              className={cn(
                'grid size-9 place-items-center rounded-full border-2 border-background',
                [
                  'bg-primary text-primary-foreground',
                  'bg-accent text-accent-foreground',
                  'bg-foreground text-background',
                ][i],
              )}
            >
              {name}
            </span>
          ))}
        </span>
      );
    case 'badge':
      return (
        <span className="flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-primary">
          <span className="size-1.5 rounded-full bg-primary" />
          Published
        </span>
      );
    case 'card':
    case 'preview-card':
      return (
        <span className={cn(panel, 'grid overflow-hidden')}>
          {slug === 'card' ? (
            <Landscape />
          ) : (
            <span className="flex items-center gap-2 px-3 pt-3">
              <Paperclip size={14} />
              Ridge.svg
            </span>
          )}
          <span className="p-2.5">
            <Lines />
          </span>
        </span>
      );
    case 'disclosure':
      return (
        <>
          <ChevronRight size={14} /> Advanced options
        </>
      );
    case 'metric':
      return (
        <span className="grid gap-1">
          Prints sold
          <span className="flex items-center gap-2 text-(length:--dhatu-section-title) font-semibold tabular-nums">
            1,284 <ArrowUpRight className="text-primary" size={16} />
          </span>
        </span>
      );
    case 'charts':
      return (
        <svg aria-hidden="true" viewBox="0 0 140 72" width="132" fill="var(--primary)">
          <path d="M1 8H139 M1 36H139 M1 64H139" stroke="var(--border)" strokeDasharray="3 4" />
          {[27, 41, 23, 36, 54, 31, 47].map((height, index) => (
            <rect
              key={height}
              x={index * 20 + 3}
              y={64 - height}
              width="14"
              height={height}
              rx="2"
              fill={height === 54 ? 'var(--chart-series-2)' : undefined}
            />
          ))}
        </svg>
      );
    case 'table':
    case 'data-table':
    case 'bookings-workspace':
      return (
        <span className={cn(panel, 'grid divide-y divide-border tabular-nums')}>
          {[slug === 'bookings-workspace' ? 'Bookings' : 'Editions', 'Ridge', 'Loom'].map((label, i) => (
            <span key={label} className="flex w-36 items-center gap-2 px-2 py-1.5">
              {slug === 'data-table' && (i === 1 ? checked : <span className={box} />)}
              {label}
              <span className="ms-auto">
                {i ? i * 24 : slug === 'bookings-workspace' ? <CalendarDays size={14} /> : 'Qty'}
              </span>
            </span>
          ))}
        </span>
      );
    case 'incident-queue':
      return (
        <span className={row}>
          <TriangleAlert size={15} className="text-destructive" />2 incidents <Ellipsis size={14} />
        </span>
      );
    case 'alert':
      return (
        <span className={row}>
          <Info className="text-primary" size={16} /> Ink is running low
        </span>
      );
    case 'empty-state':
      return (
        <span className="grid justify-items-center gap-2">
          <Inbox size={24} className="text-muted-foreground" />
          No files yet
        </span>
      );
    case 'skeleton':
      return (
        <>
          <span className="size-8 rounded-full bg-foreground/15" />
          <Lines />
        </>
      );
    case 'spinner':
      return <LoaderCircle size={26} className="text-primary" />;
    case 'toast':
      return (
        <span className={row}>
          <CircleCheck size={16} className="text-primary" />
          Print saved <X size={13} />
        </span>
      );
    case 'breadcrumb':
      return (
        <>
          <span className="text-muted-foreground">Prints</span>
          <ChevronRight size={13} />
          Ridge
        </>
      );
    case 'menubar':
      return (
        <span className={row}>
          File <span className="rounded-sm bg-muted px-1.5">Edit</span> View
        </span>
      );
    case 'navigation-menu':
      return (
        <>
          Work <ChevronDown size={13} /> Studio <ChevronDown size={13} />
        </>
      );
    case 'pagination':
      return (
        <>
          <ChevronLeft size={14} />1<span className={active}>2</span>3<ChevronRight size={14} />
        </>
      );
    case 'sidebar':
      return (
        <span className={cn(panel, 'flex h-20 w-36')}>
          <span className="grid w-14 content-start gap-2 border-e border-border p-2">
            <span className={cn(line, 'bg-primary')} />
            <span className={line} />
            <span className={line} />
          </span>
        </span>
      );
    case 'stepper':
      return (
        <span className="flex items-center text-primary">
          <CircleCheck size={18} />
          <span className="h-px w-8 bg-primary" />
          <CirclePlus size={18} />
          <span className="h-px w-8 bg-border" />
          <CircleDashed size={18} />
        </span>
      );
    case 'tabs':
      return (
        <span className="flex gap-4 border-b border-border text-muted-foreground">
          <span className="border-b-2 border-primary pb-2 text-primary">Design</span> Code
        </span>
      );
    case 'toolbar':
      return (
        <span className={row}>
          <Bold size={14} />
          <Italic size={14} />
          <Underline size={14} />
          <span className="h-4 w-px bg-border" />
          <AlignLeft size={14} />
        </span>
      );
    case 'alert-dialog':
    case 'dialog':
      return (
        <span className={cn(panel, 'grid gap-3 p-3')}>
          {slug === 'dialog' ? 'Save changes?' : 'Delete print?'}
          <span className="flex items-center gap-3">
            Cancel
            <span className={cn(active, slug === 'alert-dialog' && 'bg-destructive text-destructive-foreground')}>
              {slug === 'dialog' ? 'Save' : 'Delete'}
            </span>
          </span>
        </span>
      );
    case 'context-menu':
    case 'menu':
      return (
        <>
          {slug === 'context-menu' && <MousePointer2 className="self-start" size={16} />}
          <span className={cn(panel, 'grid grid-cols-[auto_1fr] items-center gap-2 px-4 py-2')}>
            <Pencil size={13} />
            Edit
            <Copy size={13} />
            Duplicate
          </span>
        </>
      );
    case 'drawer':
      return (
        <span className={cn(panel, 'flex h-20 w-36 justify-end overflow-hidden bg-border')}>
          <span className="w-20 border-s border-border bg-card p-2">
            Options
            <span className={cn(line, 'my-2')} />
            <span className={line} />
          </span>
        </span>
      );
    case 'lightbox':
      return (
        <>
          <ChevronLeft size={14} />
          <span className="w-28 overflow-hidden rounded-sm [&>svg]:w-full">
            <Landscape />
          </span>
          <ChevronRight size={14} />
        </>
      );
    case 'popover':
      return (
        <span className="grid justify-items-center gap-2">
          <span className={row}>
            <Lines />
          </span>
          <Info size={16} />
        </span>
      );
    case 'tooltip':
      return (
        <span className="grid justify-items-center gap-2">
          <span className="rounded-sm bg-foreground px-2 py-1 text-background">Copy link</span>
          <Copy size={15} />
        </span>
      );
    case 'kbd':
      return (
        <>
          <kbd className={row}>
            <Command size={14} />
          </kbd>
          <kbd className={row}>K</kbd>
        </>
      );
    case 'scroll-area':
      return (
        <span className={row}>
          <span className="grid gap-2">
            <Lines />
            <Lines />
          </span>
          <span className="h-14 w-1 rounded-full bg-border">
            <span className="block h-6 rounded-full bg-primary" />
          </span>
        </span>
      );
    case 'separator':
      return (
        <>
          SVG <span className="mx-1 h-4 w-px bg-input" /> PNG
        </>
      );
    default:
      throw new Error(`Missing component miniature for ${slug}`);
  }
}
