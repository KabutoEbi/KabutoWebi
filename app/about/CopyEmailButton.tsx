"use client";

import { useState } from "react";
import { TbCheck, TbCopy } from "react-icons/tb";

const messages = {
  idle: "コピー",
  copied: "コピーしました",
  error: "コピーできませんでした",
};

export default function CopyEmailButton({ email }: { email: string }) {
  const [status, setStatus] = useState<keyof typeof messages>("idle");
  const Icon = status === "copied" ? TbCheck : TbCopy;

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
      window.setTimeout(() => setStatus("idle"), 2000);
    } catch {
      setStatus("error");
    }
  }

  return (
    <button
      aria-label={`メールアドレスを${messages[status]}`}
      className="copy-email"
      onClick={copyEmail}
      title={messages[status]}
      type="button"
    >
      <Icon aria-hidden="true" className="size-5" />
    </button>
  );
}
