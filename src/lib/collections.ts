import { getCollection, getEntry, type CollectionKey } from 'astro:content';

/** A collection sorted by the numbers in its ids: song-2 goes before song-10. */
export async function getOrdered<Name extends CollectionKey>(name: Name) {
  const entries = await getCollection(name);
  return entries.sort((a, b) => a.id.localeCompare(b.id, 'en', { numeric: true }));
}

/** Address of a story. Stops the build when there is no such story. */
export async function storyPath({ id }: { id: string }): Promise<string> {
  if (!(await getEntry('stories', id))) throw new Error(`Нет истории src/content/stories/${id}.mdx`);
  return `/${id}`;
}
