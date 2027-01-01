export const destinations = [
  { href: "/about", label: "About" },
  { href: "/clothes", label: "Clothes" },
  { href: "/links", label: "Links" },
  { href: "/works", label: "Works" },
] as const;

export const navigationItems = [
  { href: "/", label: "Home" },
  ...destinations,
] as const;
