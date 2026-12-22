import { useRef, useState } from 'preact/hooks';
import { useLoaded, type Prompts } from '../data';
import { copy, preamble, toast } from '../store';
import { Failed } from '../ui/bits';
import { Icon } from '../ui/icons';
import { PREAMBLE, PROMPTS, promptText, type PromptKey } from './prompts';

/** Copies a prompt and shows it on the button itself for a moment. */
export function CopyPrompt({ prompts, which, small }: { prompts: Prompts; which: PromptKey; small?: boolean }) {
  const [done, setDone] = useState(false);
  const withPreamble = preamble.use();
  const timer = useRef(0);
  const { name, use } = PROMPTS.find((p) => p.key === which)!;
  const press = async () => {
    const ok = await copy(promptText(prompts, which, withPreamble));
    toast(ok ? `${name} prompt copied${which === 'astra' && withPreamble ? ', with the art direction on top' : ''}` : 'The browser blocked copying. Open “Read” and copy by hand.');
    if (!ok) return;
    setDone(true);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setDone(false), 1900);
  };
  return (
    <button type="button" class={`copy${done ? ' done' : ''}${small ? ' small' : ''}`} onClick={press} data-prompt={which} aria-label={`Copy the ${name} prompt`}>
      <Icon name={done ? 'check' : 'copy'} />
      <span><b>{done ? 'Copied' : small ? `Copy ${name}` : name}</b>{!small && <small>{use}</small>}</span>
    </button>
  );
}

export function PreambleSwitch() {
  const on = preamble.use();
  return (
    <label class="switch" title="Puts the environment-tech-artist skill and ART_DIRECTION.md above the Astra prompt">
      <input type="checkbox" role="switch" checked={on} onChange={(e) => preamble.set(e.currentTarget.checked)} />
      <i /><span>Add art direction to Astra</span>
    </label>
  );
}

export function PromptBar({ id }: { id: string }) {
  const { data: prompts, error, retry } = useLoaded<Prompts>(`prompts/${id}.json`);
  const [shown, setShown] = useState<PromptKey>('nano');
  const withPreamble = preamble.use();
  const reader = useRef<HTMLDialogElement>(null);
  if (error) return <Failed what="The prompts" retry={retry} />;
  if (!prompts) return null;
  const ready = PROMPTS.filter((p) => prompts[p.key]);
  return (
    <section class="prompt-bar" aria-label="Prompts to copy">
      <div class="prompt-inner">
        <h2>Copy a prompt</h2>
        <div class="prompt-buttons">{ready.map((p) => <CopyPrompt key={p.key} prompts={prompts} which={p.key} />)}</div>
        {prompts.astra ? <PreambleSwitch /> : <p class="prompt-note">Concept-sheet and Astra prompts come with the build-first picks.</p>}
        <button type="button" class="button plain small" onClick={() => reader.current?.showModal()}><Icon name="text" />Read</button>
      </div>
      <dialog ref={reader} class="reader" autofocus aria-label="Prompt text" onClick={(e) => { if (e.target === e.currentTarget) reader.current?.close(); }}>
        <div class="reader-in">
          <div class="reader-head">
            <div class="reader-tabs" role="group" aria-label="Prompt">
              {ready.map((p) => <button key={p.key} type="button" aria-pressed={shown === p.key} onClick={() => setShown(p.key)}>{p.name}</button>)}
            </div>
            <button type="button" class="round" aria-label="Close" onClick={() => reader.current?.close()}><Icon name="close" /></button>
          </div>
          <div class="reader-text" tabindex={0}>
            {shown === 'astra' && withPreamble && <p class="reader-preamble">{PREAMBLE}</p>}
            <p>{prompts[shown]}</p>
          </div>
          <div class="reader-foot"><CopyPrompt prompts={prompts} which={shown} small />{shown === 'astra' && <PreambleSwitch />}</div>
        </div>
      </dialog>
    </section>
  );
}
