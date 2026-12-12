'use client';
import { useEffect, useState } from 'react';
import { resolveBoard, studioChange } from '@/lib/studio';
import type { Design } from '@/lib/studio-catalogue';

const storageKey = 'dhatu-studio-board';

export function useBoard(catalogue: Design[]) {
  const [board, setBoard] = useState<Design[]>([]);
  const [editing, setEditing] = useState(false);
  const [selected, setSelected] = useState<Design>();
  const [cleared, setCleared] = useState<Design[]>();
  const [sessionOnly, setSessionOnly] = useState(false);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    // Opening a shared link should leave this browser's saved board alone.
    const shared = params.get('board');
    if (shared !== null) {
      setBoard(resolveBoard(catalogue, shared));
      setEditing(true);
    } else {
      setSelected(catalogue.find((item) => item.id === params.get('design')));
      try {
        setBoard(resolveBoard(catalogue, localStorage.getItem(storageKey) ?? ''));
      } catch {
        setSessionOnly(true);
      }
    }
  }, [catalogue]);

  function showBoard(active: boolean, items = board) {
    setEditing(active);
    setSelected(undefined);
    const url = new URL(window.location.href);
    url.searchParams.delete('design');
    if (active) url.searchParams.set('board', items.map((item) => item.id).join(','));
    else url.searchParams.delete('board');
    window.history.replaceState(window.history.state, '', url);
    window.dispatchEvent(new Event(studioChange));
  }

  function save(items: Design[], open = editing) {
    setCleared(undefined);
    setBoard(items);
    if (open) showBoard(true, items);
    try {
      localStorage.setItem(storageKey, items.map((item) => item.id).join(','));
    } catch {
      setSessionOnly(true);
    }
  }
  function toggle(item: Design) {
    save(
      board.some((entry) => entry.id === item.id) ? board.filter((entry) => entry.id !== item.id) : [...board, item],
    );
  }
  function move(from: number, to: number) {
    if (from === to || !board[from] || !board[to]) return;
    const items = board.slice();
    items.splice(to, 0, ...items.splice(from, 1));
    save(items);
  }
  function addTemplate(ids: string[]) {
    save(resolveBoard(catalogue, [...board.map((item) => item.id), ...ids].join(',')), true);
  }

  function clear() {
    save([]);
    setCleared(board);
  }
  const restore = cleared ? () => save(cleared) : undefined;

  return { board, editing, selected, showBoard, sessionOnly, toggle, move, addTemplate, clear, restore };
}
