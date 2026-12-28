import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';

const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/stories/**/*.{jpg,png}', {
  eager: true,
});

/** Photo from the folder of a story. Stops the build when it is missing. */
export function storyImage(story: string | undefined, name: string): ImageMetadata {
  const path = `src/assets/stories/${story}/${name}`;
  const file = files[`/${path}`];
  if (!file) throw new Error(`Нет картинки ${path}`);
  return file.default;
}

/** Address of the large copy that the lightbox shows. */
export async function zoomUrl(src: ImageMetadata): Promise<string> {
  return (await getImage({ src, width: Math.min(2000, src.width) })).src;
}
