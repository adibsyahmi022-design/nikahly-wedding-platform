"use client";

import { useState, type FormEvent, type ReactNode } from "react";

export const demoUnavailableMessage = "This feature is unavailable in the GitHub Pages demo.";

export function DemoUnavailableNotice({ className = "" }: { className?: string }) {
  return (
    <p className={`rounded-[16px] border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--text-muted)] ${className}`}>
      {demoUnavailableMessage}
    </p>
  );
}

export function DemoUnavailableForm({ children, className = "" }: { children: ReactNode; className?: string }) {
  const [message, setMessage] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(demoUnavailableMessage);
  }

  return (
    <>
      <form className={className} onSubmit={handleSubmit}>
        {children}
      </form>
      {message ? <DemoUnavailableNotice className="mt-4" /> : null}
    </>
  );
}
