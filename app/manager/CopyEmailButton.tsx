"use client";

import { useState } from "react";
import { emailAddress } from "./constants";

type CopyStatus = "idle" | "copied" | "error";

export default function CopyEmailButton() {
  const [status, setStatus] = useState<CopyStatus>("idle");
  const copied = status === "copied";

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setStatus("copied");
      window.setTimeout(() => setStatus("idle"), 2000);
    } catch {
      setStatus("error");
    }
  }

  const label =
    status === "copied"
      ? "メールアドレスをコピーしました"
      : status === "error"
        ? "メールアドレスをコピーできませんでした"
        : "メールアドレスをコピー";
  const title =
    status === "copied"
      ? "コピーしました"
      : status === "error"
        ? "コピーできませんでした"
        : "コピー";

  return (
    <button
      aria-label={label}
      className="absolute top-3 right-3 grid size-10 place-items-center rounded-lg border border-navy-300 bg-navy-50 text-navy-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-600 sm:top-5 sm:right-5"
      onClick={copyEmail}
      title={title}
      type="button"
    >
      {copied ? (
        <svg aria-hidden="true" fill="none" viewBox="0 0 24 24" className="size-5">
          <path
            d="m5 12 4 4L19 6"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </svg>
      ) : (
        <svg aria-hidden="true" fill="none" viewBox="0 0 24 24" className="size-5">
          <rect
            height="13"
            rx="2"
            stroke="currentColor"
            strokeWidth="2"
            width="13"
            x="8"
            y="8"
          />
          <path
            d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </svg>
      )}
    </button>
  );
}
