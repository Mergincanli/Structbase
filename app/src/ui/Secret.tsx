import { useEffect, useRef } from 'preact/hooks';
import { aiPrompts, opening } from '../store';
import { Icon } from './icons';

export const isTyping = (e: KeyboardEvent) => e.target instanceof Element && !!e.target.closest('input:not([type=checkbox]), textarea, select, [contenteditable]');

/** The secret options: the ] key opens and closes them, and nothing on the page mentions it. */
export function SecretOptions() {
  const box = useRef<HTMLDialogElement>(null);
  const prompts = aiPrompts.use();
  const opens = opening.use();
  useEffect(() => {
    const press = (e: KeyboardEvent) => {
      if (e.key !== ']' || e.repeat || isTyping(e)) return;
      if (box.current!.open) box.current!.close(); else box.current!.showModal();
    };
    addEventListener('keydown', press);
    return () => removeEventListener('keydown', press);
  }, []);
  return (
    <dialog ref={box} class="secret" aria-labelledby="secret-title" onClick={(e) => { if (e.target === e.currentTarget) box.current?.close(); }}>
      <div class="secret-in">
        <header>
          <h2 id="secret-title">Secret options</h2>
          <button type="button" class="round" aria-label="Close" onClick={() => box.current?.close()}><Icon name="close" /></button>
        </header>
        <label class="switch">
          <input type="checkbox" role="switch" autofocus checked={prompts} onChange={(e) => aiPrompts.set(e.currentTarget.checked)} />
          <i /><span><b>AI prompts</b><small>On style sheets, the moodboard and its exports, plus the GitHub links</small></span>
        </label>
        <label class="switch">
          <input type="checkbox" role="switch" checked={opens} onChange={(e) => opening.set(e.currentTarget.checked)} />
          <i /><span><b>Opening</b><small>The paper map that rolls out when the front page opens</small></span>
        </label>
        <p><kbd>]</kbd> opens and closes this menu</p>
      </div>
    </dialog>
  );
}
