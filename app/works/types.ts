type WorkLink = {
  label: string;
  url: string;
  isExternal: boolean;
  note?: string;
};

export const categoryLabels = {
  hardware: "ハード",
  game: "ゲーム",
  site: "サイト",
  app: "アプリ",
  other: "その他",
} as const;

export type WorkCategory = keyof typeof categoryLabels;

export type Work = {
  id: string;
  href: string;
  number: string;
  image?: string;
  title: string;
  category: WorkCategory;
  description: string;
  technologies: readonly string[];
  isInDevelopment: boolean;
  urls: readonly WorkLink[];
};
