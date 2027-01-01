"use client";

import { useRef, type ReactNode } from "react";
import { TbChevronRight, TbX } from "react-icons/tb";

type Props = {
  title: string;
  icon: ReactNode;
  children: ReactNode;
};

export default function AboutSection({ title, icon, children }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
        {icon}
        {title}
        <TbChevronRight aria-hidden="true" />
      </button>
      <dialog
        ref={dialog}
        aria-label={title}
        className="about-dialog"
        onClick={event => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <section>
          <header>
            <h2>{title}</h2>
            <button type="button" aria-label="閉じる" onClick={() => dialog.current?.close()}>
              <TbX aria-hidden="true" />
            </button>
          </header>
          {children}
        </section>
      </dialog>
    </>
  );
}
