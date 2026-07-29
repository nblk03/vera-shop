"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [sent, setSent] = useState(false);

  return (
    <form
      className="mx-auto flex max-w-sm gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      {sent ? (
        <p className="w-full py-3 text-sm">Merci, vérifiez vos emails ✓</p>
      ) : (
        <>
          <input
            type="email"
            required
            placeholder="Votre email"
            className="w-full rounded-full border border-white/20 bg-transparent px-5 py-3 text-sm text-white placeholder:text-white/40 focus:border-white/60 focus:outline-none"
          />
          <button
            type="submit"
            className="shrink-0 rounded-full bg-bg px-6 py-3 text-[13px] uppercase tracking-[0.08em] text-ink"
          >
            Envoyer
          </button>
        </>
      )}
    </form>
  );
}
