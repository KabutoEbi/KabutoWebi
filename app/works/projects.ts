import { notFound } from "next/navigation";
import data from "../../data/works.json";
import type { Work } from "./types";

export const works = data.works.map(work => ({
  ...work,
  id: work.title.replaceAll(" ", "-"),
})) as Work[];

export function getWork(id: string) {
  // Next.js can pass percent-encoded route parameters during prerendering.
  const work = works.find(item => item.id === id || encodeURIComponent(item.id) === id);
  if (!work) notFound();
  return work;
}
