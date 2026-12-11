'use client';

import Link from 'fumadocs-core/link';
import { Archive, ArrowLeft, CalendarDays, Inbox as InboxIcon, MailOpen, Send } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { typography } from '@/registry/dhatu/lib/foundations';
import { Button, buttonVariants } from '@/registry/dhatu/ui/button';
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
} from '@/registry/dhatu/ui/empty-state';
import { Kbd, KbdGroup } from '@/registry/dhatu/ui/kbd';
import { Textarea } from '@/registry/dhatu/ui/textarea';
import { useToastManager } from '@/registry/dhatu/ui/toast';
import { ToggleGroup, ToggleItem } from '@/registry/dhatu/ui/toggle-group';
import { Tooltip, TooltipPopup, TooltipTrigger } from '@/registry/dhatu/ui/tooltip';
import { dateTime, initialThreads } from './data';
import { PageHeader, Person } from './parts';
import { useStudio } from './studio';

export default function InboxScreen({ initial }: { initial?: string }) {
  const {
    threads,
    setThreads,
    bookings,
    preferences: { locale },
  } = useStudio();
  const toasts = useToastManager();
  const [view, setView] = useState<'all' | 'unread'>('all');
  const [selected, setSelected] = useState(initial);
  const [draft, setDraft] = useState('');
  const pane = useRef<HTMLElement>(null);
  const list = view === 'unread' ? threads.filter((thread) => thread.unread) : threads;
  const thread = threads.find((item) => item.id === selected);
  const booking = bookings.find((row) => row.id === thread?.bookingId);
  const unread = threads.filter((item) => item.unread).length;

  // Opening a conversation moves focus to it, so keyboard and screen reader users land on the
  // messages instead of staying on the list.
  useEffect(() => {
    if (selected) pane.current?.focus();
  }, [selected]);

  function open(id: string) {
    setSelected(id);
    setDraft('');
    setThreads((current) => current.map((item) => (item.id === id ? { ...item, unread: false } : item)));
  }
  function send() {
    const text = draft.trim();
    if (!thread || !text) return;
    setThreads((current) =>
      current.map((item) =>
        item.id === thread.id
          ? {
              ...item,
              messages: [...item.messages, { from: 'studio' as const, text, at: '2026-12-10T09:00:00Z' }],
            }
          : item,
      ),
    );
    setDraft('');
    toasts.add({ type: 'success', title: 'Reply sent', description: `To ${thread.guest}.` });
  }
  function archive() {
    if (!thread) return;
    const removed = thread;
    const index = threads.indexOf(thread);
    setThreads((current) => current.filter((item) => item.id !== removed.id));
    setSelected(undefined);
    const id = toasts.add({
      title: 'Conversation archived',
      description: removed.guest,
      timeout: 8000,
      actionProps: {
        children: 'Undo',
        onClick() {
          toasts.close(id);
          setThreads((current) => [...current.slice(0, index), removed, ...current.slice(index)]);
          setSelected(removed.id);
        },
      },
    });
  }

  return (
    <>
      <PageHeader
        title="Inbox"
        description={
          unread
            ? `${unread} unread ${unread === 1 ? 'conversation' : 'conversations'} from guests.`
            : 'You have read every conversation.'
        }
      >
        <ToggleGroup
          aria-label="Show conversations"
          size="sm"
          value={[view]}
          onValueChange={([next]) => next && setView(next as typeof view)}
        >
          <ToggleItem value="all">All</ToggleItem>
          <ToggleItem value="unread">Unread</ToggleItem>
        </ToggleGroup>
      </PageHeader>

      {threads.length === 0 ? (
        <EmptyState size="lg">
          <EmptyStateIcon>
            <InboxIcon />
          </EmptyStateIcon>
          <EmptyStateTitle>Inbox zero</EmptyStateTitle>
          <EmptyStateDescription>
            Every conversation is archived. New messages from guests arrive here.
          </EmptyStateDescription>
          <EmptyStateActions>
            <Button size="sm" variant="outline" intent="neutral" onClick={() => setThreads(initialThreads)}>
              Restore the demo conversations
            </Button>
          </EmptyStateActions>
        </EmptyState>
      ) : (
        <div className="grid min-h-112 overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-xs md:grid-cols-[18rem_minmax(0,1fr)]">
          <nav aria-label="Conversations" className={cn('border-border md:border-e', selected && 'hidden md:block')}>
            {list.length === 0 ? (
              <EmptyState variant="ghost" size="sm" className="h-full content-center">
                <EmptyStateIcon>
                  <MailOpen />
                </EmptyStateIcon>
                <EmptyStateTitle>Nothing unread</EmptyStateTitle>
                <EmptyStateActions>
                  <Button size="sm" variant="ghost" intent="neutral" onClick={() => setView('all')}>
                    Show all
                  </Button>
                </EmptyStateActions>
              </EmptyState>
            ) : (
              <ul className="divide-y divide-border">
                {list.map((item) => {
                  const last = item.messages[item.messages.length - 1];
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        aria-current={item.id === selected ? 'true' : undefined}
                        onClick={() => open(item.id)}
                        className="flex w-full items-start gap-3 px-4 py-3 text-start transition-[background-color] duration-(--dhatu-duration) ease-out hover:bg-muted focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring aria-[current]:bg-muted motion-reduce:transition-none"
                      >
                        <Person name={item.guest} />
                        <span className="grid min-w-0 flex-1 gap-0.5">
                          <span className="flex items-center justify-between gap-2">
                            <span className={cn(typography.label, 'truncate', item.unread && 'font-semibold')}>
                              {item.guest}
                            </span>
                            {item.unread && (
                              <span className="size-2 shrink-0 rounded-full bg-primary">
                                <span className="sr-only">Unread</span>
                              </span>
                            )}
                          </span>
                          <span className={cn(typography.caption, 'line-clamp-2 text-muted-foreground')}>
                            {last.from === 'studio' && 'You: '}
                            {last.text}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </nav>

          {thread ? (
            <section
              ref={pane}
              tabIndex={-1}
              aria-label={`Conversation with ${thread.guest}`}
              className="grid min-w-0 grid-rows-[auto_1fr_auto] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
            >
              <header className="flex flex-wrap items-center gap-2 border-b border-border px-4 py-3">
                <Button
                  size="sm"
                  variant="ghost"
                  intent="neutral"
                  className="md:hidden"
                  aria-label="Back to conversations"
                  onClick={() => setSelected(undefined)}
                >
                  <ArrowLeft />
                </Button>
                <div className="grid min-w-0 flex-1">
                  <h2 className={cn(typography.label, 'truncate')}>{thread.guest}</h2>
                  {booking && (
                    <span className={cn(typography.caption, 'truncate text-muted-foreground')}>
                      {booking.service} · {booking.status}
                    </span>
                  )}
                </div>
                {booking && (
                  <Link
                    href={`/workspace/bookings/${booking.id}`}
                    className={buttonVariants({ size: 'sm', variant: 'outline', intent: 'neutral' })}
                  >
                    <CalendarDays />
                    Booking
                  </Link>
                )}
                <Tooltip>
                  <TooltipTrigger
                    render={<Button size="sm" variant="ghost" intent="neutral" aria-label="Archive conversation" />}
                    onClick={archive}
                  >
                    <Archive />
                  </TooltipTrigger>
                  <TooltipPopup>Archive</TooltipPopup>
                </Tooltip>
              </header>
              <ol className="grid content-start gap-3 overflow-y-auto p-4">
                {thread.messages.map((message, index) => {
                  const mine = message.from === 'studio';
                  return (
                    // biome-ignore lint/suspicious/noArrayIndexKey: messages are only ever appended
                    <li key={index} className={cn('grid max-w-[85%] gap-1', mine && 'justify-self-end')}>
                      <p
                        className={cn(
                          typography.bodySmall,
                          'rounded-lg px-3 py-2',
                          mine ? 'bg-primary text-primary-foreground' : 'bg-muted',
                        )}
                      >
                        <span className="sr-only">{mine ? 'You: ' : `${thread.guest}: `}</span>
                        {message.text}
                      </p>
                      <time
                        dateTime={message.at}
                        className={cn(typography.caption, 'text-muted-foreground', mine && 'justify-self-end')}
                      >
                        {dateTime(locale, message.at)}
                      </time>
                    </li>
                  );
                })}
              </ol>
              <form
                className="grid gap-2 border-t border-border p-4"
                onSubmit={(event) => {
                  event.preventDefault();
                  send();
                }}
              >
                <Textarea
                  aria-label={`Reply to ${thread.guest}`}
                  placeholder={`Reply to ${thread.guest.split(' ')[0]}…`}
                  rows={3}
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
                      event.preventDefault();
                      send();
                    }
                  }}
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className={cn(typography.caption, 'flex items-center gap-1.5 text-muted-foreground')}>
                    <KbdGroup>
                      <Kbd size="sm">Ctrl</Kbd>
                      <Kbd size="sm">Enter</Kbd>
                    </KbdGroup>
                    to send
                  </span>
                  <Button type="submit" size="sm" disabled={!draft.trim()} focusableWhenDisabled>
                    <Send data-icon="inline-start" />
                    Send reply
                  </Button>
                </div>
              </form>
            </section>
          ) : (
            <EmptyState variant="ghost" className="hidden content-center md:grid">
              <EmptyStateIcon>
                <InboxIcon />
              </EmptyStateIcon>
              <EmptyStateTitle>Choose a conversation</EmptyStateTitle>
              <EmptyStateDescription>Messages and the linked booking open here.</EmptyStateDescription>
            </EmptyState>
          )}
        </div>
      )}
    </>
  );
}
