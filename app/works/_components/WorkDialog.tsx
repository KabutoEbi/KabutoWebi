"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import { TbX } from "react-icons/tb";

export default function WorkDialog({ children }: { children: ReactNode }) {
  const router = useRouter();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      className="work-dialog"
      aria-labelledby="work-title"
      onCancel={event => {
        event.preventDefault();
        router.back();
      }}
      onClick={event => {
        if (event.target === event.currentTarget) router.back();
      }}
    >
      <button
        className="back-to-street work-close"
        type="button"
        onClick={() => router.back()}
      >
        <TbX aria-hidden="true" /> 本を閉じる
      </button>
      {children}
    </dialog>
  );
}
