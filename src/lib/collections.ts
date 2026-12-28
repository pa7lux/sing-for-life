import { getCollection, type CollectionKey } from 'astro:content';

/** A collection in the order of its file: entries are numbered, song-2 goes before song-10. */
export async function getOrdered<Name extends CollectionKey>(name: Name) {
  const entries = await getCollection(name);
  return entries.sort((a, b) => a.id.localeCompare(b.id, 'en', { numeric: true }));
}
