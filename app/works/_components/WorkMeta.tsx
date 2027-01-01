import { categoryLabels, type Work } from "../types";

export default function WorkMeta({ work }: { work: Work }) {
  return (
    <div className="work-meta">
      <span>{categoryLabels[work.category]}</span>
      {work.isInDevelopment && <span className="work-status">開発中</span>}
    </div>
  );
}
