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
      <div className="work-dialog-content">
        <button
          className="work-close"
          type="button"
          aria-label="詳細を閉じる"
          onClick={() => router.back()}
        >
          <TbX aria-hidden="true" />
        </button>
        {children}
      </div>
    </dialog>
  );
}
