import "server-only";

import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { ChapterContentSchema, type ChapterContent } from "@/lib/schemas";
import { padChapter } from "@/lib/utils";

export const JOSHUA_BOOKS = {
  "joshua": {
    slug: "joshua",
    name: "Joshua",
    chapterCount: 24,
    verseCounts: [18, 24, 17, 24, 15, 27, 26, 35, 27, 43, 23, 24, 33, 15, 63, 10, 18, 28, 51, 9, 45, 34, 16, 33]
  }
} as const;

export type JoshuaBookSlug = keyof typeof JOSHUA_BOOKS;
export type JoshuaBookConfig = (typeof JOSHUA_BOOKS)[JoshuaBookSlug];

export type ChapterAdjacency = {
  previous: number | null;
  next: number | null;
};

const contentRoot = join(process.cwd(), "content");

export function getJoshuaBookConfig(bookSlug: JoshuaBookSlug): JoshuaBookConfig {
  return JOSHUA_BOOKS[bookSlug];
}

export function getJoshuaStaticParams(bookSlug: JoshuaBookSlug) {
  const { chapterCount } = getJoshuaBookConfig(bookSlug);
  return Array.from({ length: chapterCount }, (_, index) => ({ chapter: String(index + 1) }));
}

export function parseJoshuaChapterNumber(
  bookSlug: JoshuaBookSlug,
  chapter: number | string
): number | null {
  const rawChapter = String(chapter);
  if (!/^[1-9]\d*$/.test(rawChapter)) return null;

  const chapterNumber = Number(rawChapter);
  const { chapterCount } = getJoshuaBookConfig(bookSlug);
  if (!Number.isSafeInteger(chapterNumber) || chapterNumber > chapterCount) return null;

  return chapterNumber;
}

export function getJoshuaChapter(
  bookSlug: JoshuaBookSlug,
  chapter: number | string
): ChapterContent | null {
  const chapterNumber = parseJoshuaChapterNumber(bookSlug, chapter);
  if (chapterNumber === null) return null;

  const config = getJoshuaBookConfig(bookSlug);
  const chapterPath = join(contentRoot, config.slug, `chapter-${padChapter(chapterNumber)}.json`);
  if (!existsSync(chapterPath)) return null;

  const parsed = ChapterContentSchema.parse(JSON.parse(readFileSync(chapterPath, "utf8")));
  const expectedVerseCount = config.verseCounts[chapterNumber - 1];

  if (parsed.chapterNumber !== chapterNumber) {
    throw new Error(
      `${config.name} ${chapterNumber} loaded chapterNumber ${parsed.chapterNumber}.`
    );
  }

  if (parsed.verses.length !== expectedVerseCount) {
    throw new Error(
      `${config.name} ${chapterNumber} has ${parsed.verses.length} verses; expected ${expectedVerseCount}.`
    );
  }

  parsed.verses.forEach((verse, index) => {
    const expectedReference = `${config.name} ${chapterNumber}:${index + 1}`;
    if (verse.verse !== expectedReference) {
      throw new Error(
        `${config.name} ${chapterNumber} contains ${verse.verse}; expected ${expectedReference}.`
      );
    }
  });

  return parsed;
}

export function getJoshuaChapterAdjacency(
  bookSlug: JoshuaBookSlug,
  chapter: number | string
): ChapterAdjacency | null {
  const chapterNumber = parseJoshuaChapterNumber(bookSlug, chapter);
  if (chapterNumber === null) return null;

  const { chapterCount } = getJoshuaBookConfig(bookSlug);
  return {
    previous: chapterNumber > 1 ? chapterNumber - 1 : null,
    next: chapterNumber < chapterCount ? chapterNumber + 1 : null
  };
}
