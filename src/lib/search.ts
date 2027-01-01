import type { LinkSection, PageLink } from '@/content/links';

export type SearchGroup = { title: string; links: PageLink[] };

const normalize = (text: string) =>
  text
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .toLowerCase();

/** Finds links where every word appears in the link, its heading or its section. */
export function searchLinks(sections: LinkSection[], query: string): SearchGroup[] {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];

  const visit = (section: LinkSection): SearchGroup[] => {
    const pick = (links: PageLink[], heading = '') =>
      links.filter(({ label, url }) => {
        const text = normalize(`${label} ${url} ${heading} ${section.title}`);
        return words.every((word) => text.includes(word));
      });
    const links = [
      ...pick(section.links ?? []),
      ...(section.groups ?? []).flatMap((group) => pick(group.links, group.heading)),
    ];
    return [
      ...(links.length > 0 ? [{ title: section.title, links }] : []),
      ...(section.sections ?? []).flatMap(visit),
    ];
  };
  return sections.flatMap(visit);
}
