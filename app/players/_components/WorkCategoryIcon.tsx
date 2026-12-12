import type { WorkCategory } from "../types";

const categoryLabels: Readonly<Record<WorkCategory, string>> = {
  hardware: "ハード",
  game: "ゲーム",
  site: "サイト",
  app: "アプリ",
  other: "その他",
};

function CategoryGlyph({ category }: { category: WorkCategory }) {
  const commonProps = {
    "aria-hidden": true,
    className: "size-4",
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.8,
    viewBox: "0 0 24 24",
  };

  switch (category) {
    case "hardware":
      return (
        <svg {...commonProps}>
          <rect height="12" rx="2" width="12" x="6" y="6" />
          <path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4" />
          <path d="M10 10h4v4h-4z" />
        </svg>
      );
    case "game":
      return (
        <svg {...commonProps}>
          <path d="M8.5 8h7a5.5 5.5 0 0 1 5.2 7.3l-.8 2.3a2.2 2.2 0 0 1-3.6.9L14.8 17H9.2l-1.5 1.5a2.2 2.2 0 0 1-3.6-.9l-.8-2.3A5.5 5.5 0 0 1 8.5 8Z" />
          <path d="M8 11v4m-2-2h4m6-1h.01m2 2h.01" />
        </svg>
      );
    case "site":
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
        </svg>
      );
    case "app":
      return (
        <svg {...commonProps}>
          <rect height="18" rx="2.5" width="12" x="6" y="3" />
          <path d="M10 6h4m-3 12h2" />
        </svg>
      );
    case "other":
      return (
        <svg {...commonProps}>
          <circle cx="7" cy="8" r="3" />
          <path d="m17 5 3 6h-6l3-6Z" />
          <rect height="6" rx="1" width="6" x="5" y="14" />
        </svg>
      );
  }
}

export default function WorkCategoryIcon({
  category,
}: {
  category: WorkCategory;
}) {
  const label = categoryLabels[category];

  return (
    <span
      aria-label={`${label}カテゴリ`}
      className="inline-flex size-6 shrink-0 items-center justify-center rounded-md border border-black bg-white text-black"
      role="img"
      title={label}
    >
      <CategoryGlyph category={category} />
    </span>
  );
}
