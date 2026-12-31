import type { ReactNode } from "react";
import type { Work, WorkCategory } from "../types";

export const categoryLabels: Readonly<Record<WorkCategory, string>> = {
  hardware: "ハード",
  game: "ゲーム",
  site: "サイト",
  app: "アプリ",
  other: "その他",
};

export default function WorkMeta({ work, children }: { work: Work; children?: ReactNode }) {
  return (
    <div className="work-meta">
      <span className="work-number">{work.number}</span>
      <span>{categoryLabels[work.category]}</span>
      {work.isInDevelopment && <span className="work-status">開発中</span>}
      {children}
    </div>
  );
}
