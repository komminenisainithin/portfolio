"use client";

import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    setTimeout(() => setStatus("idle"), 2500);
  }

  return (
    <button type="button" onClick={copy} className="link cursor-pointer py-2">
      <span aria-live="polite">
        {status === "copied" ? "Email copied" : status === "failed" ? "Couldn't copy, select it above" : "Copy email"}
      </span>
    </button>
  );
}
