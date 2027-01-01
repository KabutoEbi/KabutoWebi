"use client";

import { useRef, useState, type ReactNode } from "react";
import Arrow from "../_components/Arrow";

type Props = {
  title: string;
  item: string;
  putDown: string;
  preview?: ReactNode;
  back?: ReactNode;
  children: ReactNode;
};

export default function AboutSection({ title, item, putDown, preview, back, children }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [flipped, setFlipped] = useState(false);

  return (
    <>
      <button
        type="button"
        className={`office-item ${item}`}
        aria-label={title}
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        <span className="office-marker" aria-hidden="true">▼</span>
        {preview}
      </button>
      <dialog
        ref={dialog}
        aria-label={title}
        className={`about-dialog ${item}-detail`}
        onClose={() => setFlipped(false)}
        onClick={event => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <section>
          {flipped ? back : children}
          {back && (
            <button
              type="button"
              className="flip-photo"
              aria-label={flipped ? "写真に戻す" : "裏返す"}
              onClick={() => setFlipped(value => !value)}
            >
              {flipped ? "↩︎" : "↪︎"}
            </button>
          )}
        </section>
        <button type="button" className="back-to-street about-back" onClick={() => dialog.current?.close()}>
          <Arrow />
          {putDown}
        </button>
      </dialog>
    </>
  );
}
