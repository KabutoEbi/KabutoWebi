type WorkLink = {
  label: string;
  url: string;
  isExternal: boolean;
  note?: string;
};

export type WorkCategory = "hardware" | "game" | "site" | "app" | "other";

export type Work = {
  id: string;
  number: string;
  image?: string;
  title: string;
  category: WorkCategory;
  description: string;
  technologies: readonly string[];
  isInDevelopment: boolean;
  urls: readonly WorkLink[];
};
