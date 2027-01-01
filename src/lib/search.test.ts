import assert from 'node:assert/strict';
import { test } from 'node:test';

import { searchLinks } from './search.ts';

const sections = [
  {
    title: 'Roadmaps',
    icon: 'map' as const,
    sections: [
      {
        title: 'Design',
        icon: 'brush' as const,
        links: [{ label: 'José - Illustrator', url: 'https://a.test' }],
        groups: [{ heading: 'Podcasts', links: [{ label: 'Figma Weekly', url: 'https://figma.test' }] }],
      },
      { title: 'Data', icon: 'server' as const, links: [{ label: 'SQL basics', url: 'https://b.test' }] },
    ],
  },
];
const labels = (query: string) =>
  searchLinks(sections, query).flatMap((group) => group.links.map((link) => link.label));

test('finds links in nested sections, ignoring case and accents', () => {
  assert.deepEqual(labels('JOSE'), ['José - Illustrator']);
  assert.deepEqual(searchLinks(sections, 'sql')[0].title, 'Data');
});

test('matches the section, heading and address, and needs every word', () => {
  assert.deepEqual(labels('design'), ['José - Illustrator', 'Figma Weekly']);
  assert.deepEqual(labels('design podcasts'), ['Figma Weekly']);
  assert.deepEqual(labels('b.test'), ['SQL basics']);
  assert.deepEqual(labels('design sql'), []);
});

test('returns nothing for an empty search', () => {
  assert.deepEqual(labels('   '), []);
});
