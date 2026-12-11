import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import type { Locale } from "@/lib/i18n";

const DIR = path.join(process.cwd(), "content", "journal");

export type Post = {
  slug: string;
  locale: Locale;
  title: string;
  description: string;
  date: string;
  category: string;
  draft: boolean;
  html: string;
  readingMinutes: number;
};

function load(file: string): Post {
  const [slug, locale] = file.replace(/\.md$/, "").split(/\.(?=de$|en$)/);
  const { data, content } = matter(fs.readFileSync(path.join(DIR, file), "utf8"));
  if (!data.title || !data.description || !data.date) throw new Error(`content/journal/${file}: title, description and date are required`);
  const words = content.split(/\s+/).filter(Boolean).length;
  return {
    slug,
    locale: locale as Locale,
    title: String(data.title),
    description: String(data.description),
    date: String(data.date),
    category: String(data.category ?? ""),
    draft: Boolean(data.draft),
    html: marked.parse(content, { async: false }) as string,
    readingMinutes: Math.max(1, Math.round(words / 200)),
  };
}

export function getPosts(locale: Locale): Post[] {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(`.${locale}.md`))
    .map(load)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(locale: Locale, slug: string): Post | undefined {
  const file = `${slug}.${locale}.md`;
  return fs.existsSync(path.join(DIR, file)) ? load(file) : undefined;
}

export function postLocales(slug: string): Locale[] {
  return (["de", "en"] as Locale[]).filter((l) => fs.existsSync(path.join(DIR, `${slug}.${l}.md`)));
}

export function allPostSlugs(): { slug: string; locale: Locale }[] {
  return fs.readdirSync(DIR).filter((f) => f.endsWith(".md")).map((f) => {
    const [slug, locale] = f.replace(/\.md$/, "").split(/\.(?=de$|en$)/);
    return { slug, locale: locale as Locale };
  });
}
