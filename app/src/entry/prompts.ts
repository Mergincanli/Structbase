import type { Detail } from '../data';

const REPO = 'https://raw.githubusercontent.com/Mergincanli/Shamble-Frontlines-Unreal/main';

/** Every Astra job for the game starts from the project's own art rules. */
export const PREAMBLE = `Use the $environment-tech-artist skill for this job. Read both files in full before you model anything, and follow them where they differ from the text below:
- ${REPO}/.agents/skills/environment-tech-artist/SKILL.md
- ${REPO}/docs/ART_DIRECTION.md`;

export type PromptKey = keyof Detail['prompts'];
export const PROMPTS: { key: PromptKey; name: string; use: string }[] = [
  { key: 'nano', name: 'Nano Banana 3', use: 'One concept image' },
  { key: 'concept', name: 'Concept sheet', use: 'A labelled kit sheet' },
  { key: 'astra', name: 'Astra kit', use: 'Blender kit for Unreal' },
];

export const promptText = (d: Detail, key: PromptKey, withPreamble: boolean) =>
  key === 'astra' && withPreamble ? `${PREAMBLE}\n\n${d.prompts.astra}` : d.prompts[key];
