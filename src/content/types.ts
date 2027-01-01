import type icons from './icons.json';

export type IconName = keyof typeof icons;
export type Theme = 'red' | 'black' | 'bone';

interface Labelled { label: string; icon: IconName }

/** Everything a visitor can read. One file per language implements this. */
export interface SiteContent {
  lang: string;
  meta: { title: string; description: string; ogAlt: string };
  skip: string;
  header: { contact: string; call: string; track: string; home: string };
  hero: { headline: string[]; text: string; discover: string; track: string; photoAlt: string };
  proof: { items: { value: string; label: string }[]; credentials: string };
  story: {
    headline: string[]; text: string;
    then: { year: string; text: string; caption: string; photoAlt: string };
    now: { year: string; text: string; photoAlt: string };
  };
  services: { headline: string[]; items: Labelled[]; photoAlt: string };
  /** Each inner list is one line of the wall on wide screens. */
  industries: { title: string; lines: Labelled[][] };
  companies: {
    headline: string[];
    items: { name: string; logo: 'socodam' | 'capital' | 'sodassur'; role: string; theme: Theme; services: string[] }[];
  };
  tracking: {
    headline: string; inputLabel: string; button: string; sampleReference: string;
    sampleTitle: string;
    facts: { label: string; value: string; due?: boolean }[];
    steps: { label: string; note: string; state: 'done' | 'current' | 'waiting' }[];
    states: Record<'done' | 'current' | 'waiting', string>;
    disclaimer: string;
    messages: { empty: string; sample: string; unavailable: string; email: string; emailSubject: string };
  };
  contact: {
    headline: string[]; quote: string; quoteSubject: string; quoteBody: string;
    phone: { label: string; href: string }; email: string; address: { label: string; href: string };
  };
  newsletter: {
    headline: string[]; text: string; label: string; placeholder: string; button: string; privacy: string;
    messages: { empty: string; invalid: string; demo: string };
  };
  footer: {
    tagline: string; navLabel: string; nav: { label: string; href: string }[];
    copyright: string; close: string;
    notices: { id: string; label: string; paragraphs: string[] }[];
  };
}
