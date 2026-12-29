import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { perBreakpoint, placement } from './lib/placement';

const stories = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/stories' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      heading: z.string(),
      region: z.string(),
      season: z.string().optional(),
      coordinates: z.string(),
      hero: image(),
      heroFocus: z.string().default('50% 50%'),
      heroFocusMobile: z.string().optional(),
      share: image().optional(),
      interlude: z.boolean().default(false),
      /** Interview text takes the full column when there are no names on the left. */
      wideInterview: z.boolean().default(false),
      /** false: the logo scrolls away with the page instead of staying in the corner. */
      logoFixed: z.boolean().default(true),
      /** Photos in the sliding row at the end of the story. */
      epilogue: z.array(z.object({ src: image(), alt: z.string() })).optional(),
      /** The row stands before the credits instead of after them. */
      epilogueFirst: z.boolean().default(false),
      credits: z.object({ text: z.array(z.string()), photo: z.array(z.string()) }),
      next: z.object({
        story: reference('stories'),
        label: z.string(),
        image: image(),
        focus: z.string().default('50% 50%'),
        brightness: z.number().min(0).max(1).default(0.5),
      }),
      notes: z.record(z.string(), z.string()).default({}),
      largeNotes: z.boolean().default(false),
    }),
});

const tracks = defineCollection({
  loader: file('./src/content/tracks.yaml'),
  schema: z.object({ src: z.url() }),
});

const songs = defineCollection({
  loader: file('./src/content/songs.yaml'),
  schema: z.object({
    title: z.string(),
    performer: z.string(),
    place: z.string(),
    season: z.string(),
    story: reference('stories'),
    track: reference('tracks'),
    lyrics: z.string().optional(),
  }),
});

const voices = defineCollection({
  loader: file('./src/content/voices.yaml'),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      quote: z.string(),
      place: z.string(),
      story: reference('stories'),
      photo: image(),
    }),
});

/** A named link to a story. */
const storyLink = z.object({ label: z.string(), story: reference('stories') });

const menu = defineCollection({
  loader: file('./src/content/menu.yaml'),
  schema: z.object({ region: z.string(), stories: z.array(storyLink) }),
});

/** A point on the map leads either to one story or to a list of stories. */
const point = z.strictObject({ label: z.string(), track: reference('tracks'), at: placement });
const pin = z.union([
  point.extend({ story: reference('stories') }),
  point.extend({ list: z.object({ at: placement, stories: z.array(storyLink) }) }),
]);

const places = defineCollection({
  loader: file('./src/content/places.yaml'),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      expedition: z.string(),
      season: z.string(),
      /** Every width has its own height here, in design pixels. */
      height: perBreakpoint(z.number()).required(),
      photo: image(),
      map: image(),
      mapAt: placement,
      pins: z.array(pin),
    }),
});

const press = defineCollection({
  loader: file('./src/content/press.yaml'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      outlet: z.string(),
      date: z.string(),
      url: z.url(),
      photo: image(),
    }),
});

const drawings = defineCollection({
  loader: file('./src/content/drawings.yaml'),
  schema: ({ image }) => z.object({ row: z.number(), image: image(), at: placement }),
});

const collage = defineCollection({
  loader: file('./src/content/collage.yaml'),
  schema: ({ image }) =>
    z.discriminatedUnion('kind', [
      z.object({
        kind: z.literal('text'),
        text: z.string(),
        /** The first line starts further to the right. */
        indent: z.boolean().default(true),
        at: placement,
        drift: z.number(),
      }),
      z.object({
        kind: z.literal('photo'),
        photo: image(),
        alt: z.string(),
        at: placement,
        drift: z.number().optional(),
        delay: z.number().optional(),
      }),
      z.object({ kind: z.literal('label'), text: z.string(), at: placement, delay: z.number() }),
    ]),
});

export const collections = { stories, tracks, songs, voices, drawings, menu, places, collage, press };
