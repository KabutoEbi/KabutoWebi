"use client";

import { usePathname } from "next/navigation";
import type { Work } from "../types";
import Shelves from "./Shelves";
import WorkDetail from "./WorkDetail";
import WorkDialog from "./WorkDialog";

export default function WorkList({ works }: { works: readonly Work[] }) {
  const pathname = usePathname();
  const selected = works.find(work => pathname === work.href);

  return (
    <>
      <Shelves works={works} />
      {selected && (
        <WorkDialog>
          <WorkDetail work={selected} modal />
        </WorkDialog>
      )}
    </>
  );
}
