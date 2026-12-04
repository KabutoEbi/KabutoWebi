import type { ReactNode } from "react";

export default function PageTitle({ children }: { children: ReactNode }) {
  return (
    <h1 className="border-l-4 border-teal-500 pl-3 text-3xl font-black tracking-tight">
      {children}
    </h1>
  );
}
