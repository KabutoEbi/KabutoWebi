export type WorkLink = {
  label: string;
  url: string;
  isExternal: boolean;
};

export type Work = {
  title: string;
  position: string;
  description: string;
  technologies: readonly string[];
  isInDevelopment: boolean;
  urls: readonly WorkLink[];
};

export type WorksByTeam = Record<string, readonly Work[]>;
