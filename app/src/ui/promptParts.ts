import { useEffect, useState } from 'preact/hooks';
import { aiPrompts } from '../store';

type Parts = typeof import('../entry/Prompts');

/** The prompt buttons and bar, fetched once the switch in the secret menu is on. Until then: undefined. */
export function usePromptParts(): Parts | undefined {
  const on = aiPrompts.use();
  const [parts, setParts] = useState<Parts>();
  useEffect(() => { if (on) import('../entry/Prompts').then(setParts, () => {}); }, [on]);
  return on ? parts : undefined;
}
