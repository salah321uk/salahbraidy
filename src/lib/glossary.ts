/** Glossary helpers. Terms and definitions live in site.ts → glossary. */
import { glossary } from '../content/site';

/** Glossary terms whose aliases appear in a piece of text, in A to Z order. */
export const termsIn = (text: string) =>
  glossary.filter((g) => g.aliases.some((a) => text.includes(a))).sort((a, b) => a.term.localeCompare(b.term));

/** Terms grouped by first letter, for the glossary page index. */
export const glossaryByLetter = () => {
  const sorted = [...glossary].sort((a, b) => a.term.localeCompare(b.term));
  const groups = new Map<string, typeof glossary>();
  for (const g of sorted) {
    const letter = g.term[0].toUpperCase();
    groups.set(letter, [...(groups.get(letter) ?? []), g]);
  }
  return [...groups.entries()].map(([letter, terms]) => ({ letter, terms }));
};
