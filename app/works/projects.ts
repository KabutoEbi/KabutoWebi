import { existsSync } from "node:fs";
import path from "node:path";
import { notFound } from "next/navigation";
import data from "../../data/works.json";
import type { Work } from "./types";

function findWorkImage(number: string) {
  for (const extension of ["png", "jpg", "jpeg", "webp"]) {
    const filename = `${number}.${extension}`;
    if (existsSync(path.join(process.cwd(), "public", "Works", filename))) {
      return `/Works/${filename}`;
    }
  }
}

export const works = data.works.map(work => ({
  ...work,
  id: work.title.replaceAll(" ", "-"),
})) as Work[];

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
