import { existsSync } from "node:fs";
import path from "node:path";
import { notFound } from "next/navigation";
import data from "../../data/works.json";
import { categoryLabels, type Work, type WorkCategory } from "./types";

function findWorkImage(number: string) {
  for (const extension of ["png", "jpg", "jpeg", "webp"]) {
    const filename = `${number}.${extension}`;
    if (existsSync(path.join(process.cwd(), "public", "Works", filename))) {
      return `/Works/${filename}`;
    }
  }
}

function isWorkCategory(value: string): value is WorkCategory {
  return Object.hasOwn(categoryLabels, value);
}

export const works = data.works.map((work): Work => {
  const id = work.title.replaceAll(" ", "-");
  return {
    ...work,
    id,
    href: `/works/${encodeURIComponent(id)}`,
    category: isWorkCategory(work.category) ? work.category : "other",
  };
});

// Check public/Works at render time so a refresh picks up newly added images in development.
export function withWorkImage(work: Work): Work {
  return { ...work, image: findWorkImage(work.number) };
}

export function getWork(id: string) {
  // Next.js can pass percent-encoded route parameters during prerendering.
  const work = works.find(item => item.id === id || encodeURIComponent(item.id) === id);
  if (!work) notFound();
  return withWorkImage(work);
}
