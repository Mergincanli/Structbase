import { useEffect, useState } from 'preact/hooks';

/** A small value kept in localStorage, shared by every component and every open tab. */
export function persisted<T>(key: string, initial: T, valid: (v: unknown) => v is T) {
  const read = (): T => {
    try {
      const v: unknown = JSON.parse(localStorage.getItem(key) ?? 'null');
      return valid(v) ? v : initial;
    } catch { return initial; }
  };
  let value = read();
  const listeners = new Set<() => void>();
  const tell = () => listeners.forEach((f) => f());
  addEventListener('storage', (e) => { if (e.key === key || e.key === null) { value = read(); tell(); } });
  return {
    get: () => value,
    set(next: T) {
      value = next;
      try { localStorage.setItem(key, JSON.stringify(next)); } catch { /* private mode: keep it for this visit */ }
      tell();
    },
    use(): T {
      const [, redraw] = useState(0);
      useEffect(() => {
        const f = () => redraw((n) => n + 1);
        listeners.add(f);
        return () => { listeners.delete(f); };
      }, []);
      return value;
    },
  };
}

const isStrings = (v: unknown): v is string[] => Array.isArray(v) && v.every((x) => typeof x === 'string');
const isBoolean = (v: unknown): v is boolean => typeof v === 'boolean';
const isString = (v: unknown): v is string => typeof v === 'string';

export const board = persisted<string[]>('structbase:moodboard', [], isStrings);
export const boardTitle = persisted<string>('structbase:moodboard-title', '', isString);
export const fullText = persisted<boolean>('structbase:full-text', false, isBoolean);
export const preamble = persisted<boolean>('structbase:astra-preamble', true, isBoolean);
/** Everything about AI prompts is hidden until the secret options switch it on. */
export const aiPrompts = persisted<boolean>('structbase:ai-prompts', false, isBoolean);
/** The paper map that rolls out on the front page. The script in index.html reads it too. */
export const opening = persisted<boolean>('structbase:opening', true, isBoolean);
export const layers = persisted<string[]>('structbase:layers', ['countries', 'pairs', 'spots'], isStrings);

export const isPinned = (id: string) => board.get().includes(id);
export function togglePin(id: string): boolean {
  const now = board.get();
  const pinned = now.includes(id);
  board.set(pinned ? now.filter((x) => x !== id) : [...now, id]);
  return !pinned;
}

let note = '';
let timer = 0;
const watchers = new Set<(s: string) => void>();
/** Shows a short message at the foot of the page, and reads it out to screen readers. */
export function toast(text: string) {
  note = text;
  watchers.forEach((f) => f(note));
  clearTimeout(timer);
  timer = window.setTimeout(() => { note = ''; watchers.forEach((f) => f('')); }, 2600);
}
export function useToast() {
  const [s, set] = useState(note);
  useEffect(() => { watchers.add(set); return () => { watchers.delete(set); }; }, []);
  return s;
}

export async function copy(text: string): Promise<boolean> {
  try { await navigator.clipboard.writeText(text); return true; } catch { /* no permission, or an insecure page */ }
  const area = document.createElement('textarea');
  area.value = text;
  area.style.cssText = 'position:fixed;opacity:0';
  document.body.append(area);
  area.select();
  let ok = false;
  try { ok = document.execCommand('copy'); } catch { ok = false; }
  area.remove();
  return ok;
}
