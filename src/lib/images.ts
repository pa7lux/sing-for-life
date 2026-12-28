import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/**/*.{jpg,png,svg}', {
  eager: true,
});

/** Finds an image by its path inside src/assets and stops the build when it is missing. */
export function asset(path: string): ImageMetadata {
  const file = files[`/src/assets/${path}`];
  if (!file) throw new Error(`Нет картинки src/assets/${path}`);
  return file.default;
}

/** Image from the folder of the story that is being rendered. */
export function storyImage(story: string | undefined, name: string): ImageMetadata {
  return asset(`stories/${story}/${name}`);
}
