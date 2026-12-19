import type { ReactNode } from "react";

export default function PageTitle({ children, english }: { children: ReactNode; english?: string }) {
  return (
    <header className="section-heading border-b-2 border-current pb-4">
      <div>
        {english && <p className="section-label">{english}</p>}
        <h1 className="mt-2 text-3xl font-black tracking-tight">{children}</h1>
      </div>
    </header>
  );
}
