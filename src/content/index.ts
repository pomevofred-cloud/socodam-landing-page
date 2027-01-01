import { en } from './en';
import type { SiteContent } from './types';

// To add French: create fr.ts, add it here, then add src/pages/fr/index.astro.
export const content = { en } satisfies Record<string, SiteContent>;
export type Locale = keyof typeof content;
export type { SiteContent, IconName } from './types';
