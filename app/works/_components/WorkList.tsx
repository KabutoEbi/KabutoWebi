"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Work, WorkCategory } from "../types";
import WorkCard from "./WorkCard";
import WorkDetail from "./WorkDetail";
import WorkDialog from "./WorkDialog";
import { categoryLabels } from "./WorkMeta";

const categories: readonly WorkCategory[] = ["app", "hardware", "game", "site", "other"];

export default function WorkList({ works }: { works: readonly Work[] }) {
  const pathname = usePathname();
  const selected = works.find(work => pathname === `/works/${encodeURIComponent(work.id)}`);
  const [filter, setFilter] = useState<WorkCategory | null>(null);
  const visible = works.filter(work => !filter || work.category === filter);

  return (
    <>
      <div className="filters" role="group" aria-label="制作物の種類">
        <button aria-pressed={!filter} onClick={() => setFilter(null)}>すべて</button>
        {categories.map(category => (
          <button
            key={category}
            aria-pressed={filter === category}
            onClick={() => setFilter(category)}
          >
            {categoryLabels[category]}
          </button>
        ))}
      </div>
      <div className="work-list">
        {visible.map(work => <WorkCard key={work.id} work={work} />)}
      </div>
      {selected && (
        <WorkDialog>
          <WorkDetail work={selected} modal />
        </WorkDialog>
      )}
    </>
  );
}
