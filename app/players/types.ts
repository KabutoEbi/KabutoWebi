export type WorkLink = {
  label: string;
  url: string;
  isExternal: boolean;
};

export type WorkCategory = "hardware" | "game" | "site" | "app" | "other";

export type Work = {
  shirtNumber?: number;
  title: string;
  position: string;
  category: WorkCategory;
  description: string;
  technologies: readonly string[];
  isInDevelopment: boolean;
  urls: readonly WorkLink[];
};

export type WorksByTeam = Record<string, readonly Work[]>;
